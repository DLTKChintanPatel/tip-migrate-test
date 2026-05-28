package com.tiptech.dbupdatercli.sqlplus;

import com.tiptech.dbupdaterapplication.ConnectionSettings;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.InputStreamReader;
import java.io.OutputStreamWriter;
import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;

public class SqlplusRunner {

    private static final Logger log = LoggerFactory.getLogger(SqlplusRunner.class);

    private final String serverTimeZoneId;
    private boolean lastRunHadError = false;

    public SqlplusRunner(String serverTimeZoneId) {
        this.serverTimeZoneId = serverTimeZoneId;
    }

    public boolean lastRunHadError() { return lastRunHadError; }

    public boolean execute(ConnectionSettings cs, Path script) throws Exception {
        String serverName = resolveServerName(cs);
        String fileName = script.getFileName().toString();

        List<String> args = new ArrayList<>();
        args.add("sqlplus");
        args.add("-L");
        args.add("-S");
        args.add(cs.getUserName() + "/" + cs.getPassword() + "@" + serverName);

        ProcessBuilder pb = new ProcessBuilder(args);
        pb.redirectErrorStream(false);

        long startNanos = System.nanoTime();
        Process proc = pb.start();

        try (BufferedWriter writer = new BufferedWriter(
                new OutputStreamWriter(proc.getOutputStream(), StandardCharsets.UTF_8))) {
            writer.write("WHENEVER SQLERROR EXIT FAILURE\n");
            writer.write("WHENEVER OSERROR EXIT FAILURE\n");
            writer.write("SET SERVEROUTPUT ON\n");
            if ("o210902b.sql".equals(fileName)) {
                writer.write("VAR timeZoneId varchar2(35)\n");
                writer.write("EXEC :timeZoneId := '" + serverTimeZoneId + "'\n");
            }
            writer.write("@\"" + script.toAbsolutePath() + "\"\n");
            writer.write("EXIT\n");
        }

        ScriptOutput output = new ScriptOutput();
        captureStream(proc.getInputStream(), output, false);
        captureStream(proc.getErrorStream(), output, true);

        int exitCode = proc.waitFor();
        long elapsedMs = (System.nanoTime() - startNanos) / 1_000_000;

        lastRunHadError = output.sawError || exitCode != 0;

        if (lastRunHadError) {
            log.error("FAILED: {} in {}ms (exit={})", fileName, elapsedMs, exitCode);
            for (String line : output.allLines) {
                log.error("  [{}] {}", fileName, line);
            }
            return false;
        }

        if (output.sawSkipped) {
            log.info("Skipped: {} ({}ms)", fileName, elapsedMs);
        } else {
            log.info("Executed: {} ({}ms)", fileName, elapsedMs);
        }
        if (log.isDebugEnabled()) {
            for (String line : output.allLines) log.debug("  [{}] {}", fileName, line);
        }
        return true;
    }

    private void captureStream(java.io.InputStream stream, ScriptOutput output, boolean isErrorStream) {
        try (BufferedReader reader = new BufferedReader(new InputStreamReader(stream, StandardCharsets.UTF_8))) {
            String line;
            while ((line = reader.readLine()) != null) {
                if (line.isEmpty()) continue;
                output.allLines.add(line);
                String lower = line.toLowerCase();
                if (lower.contains("ora-") || (isErrorStream && !line.isEmpty())) {
                    output.sawError = true;
                }
                if (lower.contains("skipped")) {
                    output.sawSkipped = true;
                }
            }
        } catch (Exception ex) {
            log.warn("Error reading sqlplus output: {}", ex.getMessage());
        }
    }

    private String resolveServerName(ConnectionSettings cs) {
        String url = cs.getConnectionUrl();
        if (url == null) {
            throw new IllegalStateException("ConnectionSettings.connectionUrl is null");
        }
        if (url.startsWith("jdbc:oracle:thin:@")) {
            url = url.substring("jdbc:oracle:thin:@".length());
        }
        int firstColon = url.indexOf(':');
        if (firstColon > 0) {
            int secondColon = url.indexOf(':', firstColon + 1);
            if (secondColon > 0) {
                url = url.substring(0, secondColon) + "/" + url.substring(secondColon + 1);
            }
        }
        return url;
    }

    private static class ScriptOutput {
        final List<String> allLines = new ArrayList<>();
        boolean sawError = false;
        boolean sawSkipped = false;
    }
}
