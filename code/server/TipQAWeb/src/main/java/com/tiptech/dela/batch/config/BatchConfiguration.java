package com.tiptech.dela.batch.config;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.batch.core.configuration.annotation.EnableBatchProcessing;
import org.springframework.batch.core.explore.JobExplorer;
import org.springframework.batch.core.explore.support.JobExplorerFactoryBean;
import org.springframework.batch.core.launch.JobLauncher;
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
//@org.springframework.context.annotation.Lazy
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
        factory.setDatabaseType("SQLSERVER"); // Change to "ORACLE" if using Oracle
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
        // taskExecutor can be configured here if needed
        // jobLauncher.setTaskExecutor(new SimpleAsyncTaskExecutor());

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
}
