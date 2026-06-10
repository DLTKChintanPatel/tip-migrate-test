package com.tiptech.dela.batch.config;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.batch.core.configuration.JobRegistry;
import org.springframework.batch.core.configuration.annotation.EnableBatchProcessing;
import org.springframework.batch.core.configuration.support.JobRegistryBeanPostProcessor;
import org.springframework.batch.core.configuration.support.MapJobRegistry;
import org.springframework.batch.core.explore.JobExplorer;
import org.springframework.batch.core.explore.support.JobExplorerFactoryBean;
import org.springframework.batch.core.launch.JobLauncher;
import org.springframework.batch.core.launch.JobOperator;
import org.springframework.batch.core.launch.support.SimpleJobOperator;
import org.springframework.batch.core.launch.support.TaskExecutorJobLauncher;
import org.springframework.batch.core.repository.JobRepository;
import org.springframework.batch.core.repository.support.JobRepositoryFactoryBean;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.jdbc.datasource.DataSourceTransactionManager;
import org.springframework.transaction.PlatformTransactionManager;

import javax.sql.DataSource;
import java.sql.Connection;

/**
 * Spring Batch Infrastructure Configuration
 *
 * Configures JobRepository, JobLauncher, and JobExplorer for Spring Batch
 * (non-Boot application).
 *
 * Task 2536144: DMS Vector Sync Batch Job
 *
 * @author Ragini Khandelwal
 * @version 1.0.0
 */
@Configuration
@EnableBatchProcessing
@org.springframework.context.annotation.PropertySource("classpath:dela.properties")
public class BatchConfiguration {

    private static final Logger logger = LogManager.getLogger(BatchConfiguration.class);

    @Autowired
    @Qualifier("dataSource")
    private DataSource dataSource;

    /**
     * Job Repository - Stores job execution metadata
     * Requires Spring Batch metadata tables (see spring-batch-schema-sqlserver.sql)
     *
     * Uses method parameter injection to receive the existing TIP transaction manager
     */
    @Bean
    public JobRepository jobRepository(@Qualifier("transactionManager") PlatformTransactionManager transactionManager) throws Exception {
        logger.info("Configuring Job Repository with existing TIP transaction manager");

        JobRepositoryFactoryBean factory = new JobRepositoryFactoryBean();
        factory.setDataSource(dataSource);
        factory.setTransactionManager(transactionManager);
        factory.setDatabaseType(detectSpringBatchDatabaseType());
        factory.setTablePrefix("BATCH_"); // Default prefix
        factory.setIsolationLevelForCreate("ISOLATION_DEFAULT");

        // Initialize the factory
        factory.afterPropertiesSet();

        logger.info("Job Repository configured successfully");
        return factory.getObject();
    }

    /**
     * Job Launcher - Executes batch jobs
     * Configured for asynchronous execution
     */
    @Bean
    public JobLauncher jobLauncher(JobRepository jobRepository) throws Exception {
        logger.info("Configuring Job Launcher");

        TaskExecutorJobLauncher jobLauncher = new TaskExecutorJobLauncher();
        jobLauncher.setJobRepository(jobRepository);

        // Asynchronous execution - job runs in background
        // Using SimpleAsyncTaskExecutor to launch jobs in separate threads
        jobLauncher.setTaskExecutor(new org.springframework.core.task.SimpleAsyncTaskExecutor());

        jobLauncher.afterPropertiesSet();

        logger.info("Job Launcher configured successfully");
        return jobLauncher;
    }

    /**
     * Job Explorer - Query job execution status
     * Used by the REST API to check job status
     *
     * Uses method parameter injection to receive the existing TIP transaction manager
     */
    @Bean
    public JobExplorer jobExplorer(@Qualifier("transactionManager") PlatformTransactionManager transactionManager) throws Exception {
        logger.info("Configuring Job Explorer");

        JobExplorerFactoryBean factory = new JobExplorerFactoryBean();
        factory.setDataSource(dataSource);
        factory.setTransactionManager(transactionManager);
        factory.setTablePrefix("BATCH_");

        // Initialize the factory
        factory.afterPropertiesSet();

        logger.info("Job Explorer configured successfully");
        return factory.getObject();
    }

    /**
     * Job Operator - Provides stop and restart capabilities
     *
     * Task 2577997: Stop running batch job
     * Task 2591407: Restart stopped batch job from checkpoint
     *
     * JobOperator provides operational control over batch jobs including:
     * - stop(jobExecutionId) - Gracefully stop a running job
     * - restart(jobExecutionId) - Restart a stopped job from checkpoint
     */
    @Bean
    public JobOperator jobOperator(JobExplorer jobExplorer,
                                   JobRepository jobRepository,
                                   JobRegistry jobRegistry,
                                   JobLauncher jobLauncher) throws Exception {
        logger.info("Configuring Job Operator");

        SimpleJobOperator jobOperator = new SimpleJobOperator();
        jobOperator.setJobExplorer(jobExplorer);
        jobOperator.setJobRepository(jobRepository);
        jobOperator.setJobRegistry(jobRegistry);
        jobOperator.setJobLauncher(jobLauncher);

        jobOperator.afterPropertiesSet();

        logger.info("Job Operator configured successfully");
        return jobOperator;
    }

    /**
     * Job Registry - Tracks all registered batch jobs
     *
     * Task 2591407: Required by JobOperator for restart functionality
     *
     * The JobRegistry maintains a mapping of job names to Job bean instances.
     * When JobOperator.restart() is called, it uses this registry to locate
     * the actual Job bean that needs to be restarted.
     */
    @Bean
    public JobRegistry jobRegistry() {
        logger.info("Configuring Job Registry");
        return new MapJobRegistry();
    }

    /**
     * Job Registry Bean Post Processor
     *
     * Task 2591407: Auto-register Job beans into JobRegistry
     *
     * This post processor automatically registers all @Bean Job definitions
     * into the JobRegistry when the Spring context is initialized.
     * Without this, jobs would need to be manually registered.
     */
    @Bean
    public JobRegistryBeanPostProcessor jobRegistryBeanPostProcessor(JobRegistry jobRegistry) {
        logger.info("Configuring Job Registry Bean Post Processor");
        JobRegistryBeanPostProcessor postProcessor = new JobRegistryBeanPostProcessor();
        postProcessor.setJobRegistry(jobRegistry);
        return postProcessor;
    }

    /**
     * Detects the Spring Batch database type string from the configured TIP datasource.
     *
     * Spring Batch's JobRepositoryFactoryBean requires an explicit database type
     * so it can generate the correct DDL and SQL for its metadata tables (BATCH_*).
     *
     * Supported return values: "SQLSERVER", "ORACLE", "DB2", "MYSQL", "POSTGRES", "H2"
     * Defaults to "SQLSERVER" if detection fails (existing behaviour).
     */
    private String detectSpringBatchDatabaseType() {
        try (Connection conn = dataSource.getConnection()) {
            String product = conn.getMetaData().getDatabaseProductName();
            if (product == null) {
                logger.warn("DatabaseProductName is null, defaulting Spring Batch type to SQLSERVER");
                return "SQLSERVER";
            }
            String productLower = product.toLowerCase();
            if (productLower.contains("oracle")) {
                logger.info("Spring Batch database type detected: ORACLE (from '{}')", product);
                return "ORACLE";
            } else if (productLower.contains("microsoft sql server") || productLower.contains("sql server")) {
                logger.info("Spring Batch database type detected: SQLSERVER (from '{}')", product);
                return "SQLSERVER";
            } else if (productLower.contains("mysql") || productLower.contains("mariadb")) {
                logger.info("Spring Batch database type detected: MYSQL (from '{}')", product);
                return "MYSQL";
            } else if (productLower.contains("postgresql") || productLower.contains("postgres")) {
                logger.info("Spring Batch database type detected: POSTGRES (from '{}')", product);
                return "POSTGRES";
            } else if (productLower.contains("db2")) {
                logger.info("Spring Batch database type detected: DB2 (from '{}')", product);
                return "DB2";
            } else if (productLower.contains("h2")) {
                logger.info("Spring Batch database type detected: H2 (from '{}')", product);
                return "H2";
            } else {
                logger.warn("Unrecognised database product '{}', defaulting Spring Batch type to SQLSERVER", product);
                return "SQLSERVER";
            }
        } catch (Exception e) {
            logger.warn("Could not detect database type for Spring Batch, defaulting to SQLSERVER: {}", e.getMessage());
            return "SQLSERVER";
        }
    }
}
