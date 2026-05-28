package com.tiptech.dbupdatercli.cli;

import picocli.CommandLine.Option;

public class ConnectionOptions {

    @Option(names = "--connection-url",
            description = "Full JDBC URL (e.g. \"jdbc:oracle:thin:@tipdb_high\" for ADB).")
    public String connectionUrl;

    @Option(names = "--host", description = "On-prem Oracle host.")
    public String host;

    @Option(names = "--port", defaultValue = "1521", description = "On-prem Oracle port.")
    public int port;

    @Option(names = "--database", description = "On-prem Oracle SID.")
    public String database;

    @Option(names = "--username", required = true, description = "Customer Oracle username.")
    public String username;

    @Option(names = "--password", required = true, description = "Password.")
    public String passwordArg;

    @Option(names = "--tipqa-dir", defaultValue = ".",
            description = "Path to TIP root containing database/Update/oracle (or extracted war). Defaults to current directory.")
    public String tipqaDir;

    public String resolveConnectionString() {
        if (connectionUrl != null && !connectionUrl.isEmpty()) return connectionUrl;
        if (host == null || database == null) {
            throw new IllegalArgumentException(
                    "Must provide either --connection-url OR (--host + --port + --database)");
        }
        return host + ":" + port + ":" + database;
    }
}
