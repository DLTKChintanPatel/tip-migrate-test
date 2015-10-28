package com.tiptech.tipqadatamodel.domain;

import org.apache.commons.dbcp2.BasicDataSource;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.PropertySource;
import org.springframework.context.support.PropertySourcesPlaceholderConfigurer;
import org.springframework.orm.hibernate4.HibernateTransactionManager;
import org.springframework.orm.hibernate4.LocalSessionFactoryBuilder;
import org.springframework.transaction.annotation.EnableTransactionManagement;

import javax.sql.DataSource;
import java.util.Properties;

@Configuration
@ComponentScan("com.tiptech.tipqadatamodel")
@EnableTransactionManagement
@PropertySource("classpath:database.properties")
public class ModelContext {
	@Bean
	public static PropertySourcesPlaceholderConfigurer placeHolderConfigurer() {
		return new PropertySourcesPlaceholderConfigurer();
	}

	@Value("${dbDriver}")
	private String dbDriver;

	@Value("${dbUrl}")
	private String dbUrl;

	@Value("${dbUserName}")
	private String dbUserName;

	@Value("${password}")
	private String password;

	@Bean(name = "dataSource")
	public DataSource getDataSource() {
		BasicDataSource dataSource = new BasicDataSource();
		dataSource.setDriverClassName(dbDriver);
		dataSource.setUrl(dbUrl);
		dataSource.setUsername(dbUserName);
		dataSource.setPassword(password);
		return dataSource;

	}

	@Value("${show_sql}")
	private String show_sql;
	
	@Value("${dialect}")
	private String dialect;
	
	@Value("${default_schema}")
	private String default_schema;
	
	@Value("${session_context}")
	private String session_context;
	
	@Value("${min_size}")
	private String min_size;
	
	@Value("${max_size}")
	private String max_size;
	
	@Value("${timeout}")
	private String timeout;
	
	@Value("${max_statements}")
	private String max_statements;
	
	@Value("${batch_size}")
	private String batch_size;
        
        @Value("${sourceTarget}")
        private String source_target;

        @Value("${projectName}")
        private String project_name;

        @Value("${topLevel}")
        private String top_level;

        @Value("${libPath}")
        private String lib_path;

        @Value("${schemaStrategy}")
        private String schema_strategy;

	private Properties getHibernateProperties() {
		Properties properties = new Properties();
		properties.put("hibernate.show_sql", show_sql);
		properties.put("hibernate.dialect",	dialect);
		properties.put("hibernate.default_schema", default_schema);
		properties.put("hibernate.current_session_context_class", session_context);
		properties.put("hibernate.c3p0.min_size", min_size);
		properties.put("hibernate.c3p0.max_size", max_size);
		properties.put("hibernate.c3p0.timeout", timeout);
		properties.put("hibernate.c3p0.max_statements", max_statements);
		
		// enables batch processing 
		// ensure you that you chunk data based on the batch size by session.flush, session.clear.
		// i.e. if batch size is 1000 then flush & clear every 1000 inserts
		properties.put("hibernate.jdbc.batch_size", batch_size);  

                // TODO: RJH - One-time build pojo gen stuff
                properties.put("hibernate.source.target", source_target);
                properties.put("hibernate.project.name", project_name);
                properties.put("hibernate.top.level", top_level);
                properties.put("hibernate.lib.path",lib_path);
                properties.put("hibernate.schema.strategy", schema_strategy);

                return properties;
	}

	@Autowired
	@Bean(name = "sessionFactory")
	public SessionFactory getSessionFactory(DataSource dataSource) {
		LocalSessionFactoryBuilder sessionBuilder = new LocalSessionFactoryBuilder(
				dataSource);
		sessionBuilder.addProperties(getHibernateProperties());
		sessionBuilder.scanPackages("com.saturnsys.skillshare.model.domain");
		return sessionBuilder.buildSessionFactory();
	}

	@Autowired
	@Bean(name = "transactionManager")
	public HibernateTransactionManager getTransactionManager(
			SessionFactory sessionFactory) {
		return  new HibernateTransactionManager(sessionFactory);
	}
}
