package com.tiptech.tipqaweb.config;

import com.tiptech.tipqadatamodel.util.ConnectionStats;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.DataSourceTransactionManager;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.session.jdbc.JdbcIndexedSessionRepository;
import org.springframework.session.jdbc.OracleJdbcIndexedSessionRepositoryCustomizer;
import org.springframework.session.jdbc.SqlServerJdbcIndexedSessionRepositoryCustomizer;
import org.springframework.session.web.http.CookieSerializer;
import org.springframework.session.web.http.DefaultCookieSerializer;
import org.springframework.session.web.http.SessionRepositoryFilter;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.support.TransactionTemplate;

import javax.sql.DataSource;
import java.time.Duration;

@Configuration
@EnableScheduling
public class JdbcSessionConfig {

    @Autowired
    private DataSource dataSource;

    /**
     * Dedicated transaction manager for Spring Session plain-JDBC operations.
     * Kept separate from TIPTransactionManager (HibernateTransactionManager) to
     * avoid mixing Hibernate session lifecycle with Spring Session JDBC operations.
     */
    @Bean("springSessionTransactionManager")
    public PlatformTransactionManager springSessionTransactionManager() {
        return new DataSourceTransactionManager(dataSource);
    }

    @Bean
    public JdbcIndexedSessionRepository sessionRepository() {
        JdbcTemplate jdbcTemplate = new JdbcTemplate(dataSource);
        TransactionTemplate txTemplate = new TransactionTemplate(springSessionTransactionManager());

        JdbcIndexedSessionRepository repo =
                new JdbcIndexedSessionRepository(jdbcTemplate, txTemplate);

        repo.setDefaultMaxInactiveInterval(Duration.ofMinutes(30));

        // Choose the SQL dialect that matches the connected database.
        // ConnectionStats.USED_DATABASE is set at startup by ConnectionStats.initializeOnStartup().
        if (ConnectionStats.USED_DATABASE == ConnectionStats.SUPPORTED_DATABASES.ORACLE) {
            new OracleJdbcIndexedSessionRepositoryCustomizer().customize(repo);
            // Fix ORA-01461: Oracle JDBC cannot bind BLOB > 4000 bytes in a MERGE...USING(SELECT FROM DUAL).
            // The OracleJdbcIndexedSessionRepositoryCustomizer sets createSessionAttributeQuery to such a MERGE.
            // Override with a plain INSERT — Spring Session tracks new vs existing attributes separately,
            // so this INSERT is only called for genuinely new attributes (no duplicate-key risk).
            repo.setCreateSessionAttributeQuery(
                "INSERT INTO SPRING_SESSION_ATTRIBUTES (SESSION_PRIMARY_ID, ATTRIBUTE_NAME, ATTRIBUTE_BYTES) " +
                "VALUES (?, ?, ?)"
            );
        } else {
            new SqlServerJdbcIndexedSessionRepositoryCustomizer().customize(repo);
        }

        return repo;
    }

    /**
     * The bean name MUST be "springSessionRepositoryFilter" — DelegatingFilterProxy
     * in web.xml looks it up by that exact name.
     */
    @Bean
    public SessionRepositoryFilter<?> springSessionRepositoryFilter(
            JdbcIndexedSessionRepository sessionRepository) {
        return new SessionRepositoryFilter<>(sessionRepository);
    }

    /**
     * Keep the cookie name as JSESSIONID so the existing logout config
     * (delete-cookies="JSESSIONID" in customContext.xml) continues to work unchanged.
     */
    @Bean
    public CookieSerializer cookieSerializer() {
        DefaultCookieSerializer serializer = new DefaultCookieSerializer();
        serializer.setCookieName("JSESSIONID");
        serializer.setUseHttpOnlyCookie(true);
        serializer.setSameSite("Lax");
        return serializer;
    }

    /**
     * Purge expired sessions from the database every minute.
     * This triggers SessionExpiredEvent which propagates as SessionDestroyedEvent,
     * causing SessionEndedListener to release record locks for timed-out sessions.
     */
    @Scheduled(cron = "0 * * * * *")
    public void cleanUpExpiredSessions() {
        sessionRepository().cleanUpExpiredSessions();
    }
}
