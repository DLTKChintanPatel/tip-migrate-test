package com.tiptech.migration.validation;

import java.nio.file.Path;
import java.util.Properties;

/**
 * Configuration class for migration validation framework
 */
public class ValidationConfig {
    private String host;
    private int port;
    private String database;
    private String username;
    private String password;
    private Path logDirectory;
    private boolean useStagingEnvironment;
    private StagingConfig stagingConfig;
    private Path hibernateConfigPath;
    private int timeoutSeconds = 300;
    private boolean enableZeroDowntime = true;
    private int maxRetries = 3;
    
    public ValidationConfig() {
        // Default constructor
    }
    
    public ValidationConfig(Properties props) {
        this.host = props.getProperty("db.host", "localhost");
        this.port = Integer.parseInt(props.getProperty("db.port", "1521"));
        this.database = props.getProperty("db.database");
        this.username = props.getProperty("db.username");
        this.password = props.getProperty("db.password");
        this.logDirectory = Path.of(props.getProperty("log.directory", "./logs"));
        this.useStagingEnvironment = Boolean.parseBoolean(props.getProperty("staging.enabled", "false"));
        this.hibernateConfigPath = Path.of(props.getProperty("hibernate.config.path", "./hibernate.cfg.xml"));
        this.timeoutSeconds = Integer.parseInt(props.getProperty("timeout.seconds", "300"));
        this.enableZeroDowntime = Boolean.parseBoolean(props.getProperty("zero.downtime.enabled", "true"));
        this.maxRetries = Integer.parseInt(props.getProperty("max.retries", "3"));
        
        if (useStagingEnvironment) {
            this.stagingConfig = new StagingConfig(props);
        }
    }
    
    // Getters and setters
    public String getHost() { return host; }
    public void setHost(String host) { this.host = host; }
    
    public int getPort() { return port; }
    public void setPort(int port) { this.port = port; }
    
    public String getDatabase() { return database; }
    public void setDatabase(String database) { this.database = database; }
    
    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
    
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    
    public Path getLogDirectory() { return logDirectory; }
    public void setLogDirectory(Path logDirectory) { this.logDirectory = logDirectory; }
    
    public boolean isUseStagingEnvironment() { return useStagingEnvironment; }
    public void setUseStagingEnvironment(boolean useStagingEnvironment) { this.useStagingEnvironment = useStagingEnvironment; }
    
    public StagingConfig getStagingConfig() { return stagingConfig; }
    public void setStagingConfig(StagingConfig stagingConfig) { this.stagingConfig = stagingConfig; }
    
    public Path getHibernateConfigPath() { return hibernateConfigPath; }
    public void setHibernateConfigPath(Path hibernateConfigPath) { this.hibernateConfigPath = hibernateConfigPath; }
    
    public int getTimeoutSeconds() { return timeoutSeconds; }
    public void setTimeoutSeconds(int timeoutSeconds) { this.timeoutSeconds = timeoutSeconds; }
    
    public boolean isEnableZeroDowntime() { return enableZeroDowntime; }
    public void setEnableZeroDowntime(boolean enableZeroDowntime) { this.enableZeroDowntime = enableZeroDowntime; }
    
    public int getMaxRetries() { return maxRetries; }
    public void setMaxRetries(int maxRetries) { this.maxRetries = maxRetries; }
}

/**
 * Configuration for staging environment validation
 */
class StagingConfig {
    private String stagingHost;
    private int stagingPort;
    private String stagingDatabase;
    private String stagingUsername;
    private String stagingPassword;
    private boolean copyProdData;
    private Path dataSubsetQuery;
    
    public StagingConfig(Properties props) {
        this.stagingHost = props.getProperty("staging.host");
        this.stagingPort = Integer.parseInt(props.getProperty("staging.port", "1521"));
        this.stagingDatabase = props.getProperty("staging.database");
        this.stagingUsername = props.getProperty("staging.username");
        this.stagingPassword = props.getProperty("staging.password");
        this.copyProdData = Boolean.parseBoolean(props.getProperty("staging.copy.prod.data", "false"));
        String queryPath = props.getProperty("staging.data.subset.query");
        if (queryPath != null) {
            this.dataSubsetQuery = Path.of(queryPath);
        }
    }
    
    // Getters and setters
    public String getStagingHost() { return stagingHost; }
    public void setStagingHost(String stagingHost) { this.stagingHost = stagingHost; }
    
    public int getStagingPort() { return stagingPort; }
    public void setStagingPort(int stagingPort) { this.stagingPort = stagingPort; }
    
    public String getStagingDatabase() { return stagingDatabase; }
    public void setStagingDatabase(String stagingDatabase) { this.stagingDatabase = stagingDatabase; }
    
    public String getStagingUsername() { return stagingUsername; }
    public void setStagingUsername(String stagingUsername) { this.stagingUsername = stagingUsername; }
    
    public String getStagingPassword() { return stagingPassword; }
    public void setStagingPassword(String stagingPassword) { this.stagingPassword = stagingPassword; }
    
    public boolean isCopyProdData() { return copyProdData; }
    public void setCopyProdData(boolean copyProdData) { this.copyProdData = copyProdData; }
    
    public Path getDataSubsetQuery() { return dataSubsetQuery; }
    public void setDataSubsetQuery(Path dataSubsetQuery) { this.dataSubsetQuery = dataSubsetQuery; }
}