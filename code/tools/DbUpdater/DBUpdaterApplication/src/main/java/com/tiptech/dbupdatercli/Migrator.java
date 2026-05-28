package com.tiptech.dbupdatercli;

import com.tiptech.convertriresult.main.ConvertRiResult;
import com.tiptech.dbupdatercli.sqlplus.SqlplusRunner;
import com.tiptech.dbupdatercli.tracking.SqlUpdateTracker;
import com.tiptech.dbupdatercli.triggers.TriggerManager;
import com.tiptech.dbupdaterapplication.ConnectionSettings;
import com.tiptech.dbupdaterapplication.CreateDatabaseActionListeners;
import com.tiptech.migratesrattachment.MigrateSrAttachmentUtil;
import com.tiptech.synctoolusage.SyncRiToolUsage;
import com.tiptech.tmpersonnelmaster.TmPersonnelMasterUtil;
import com.tiptech.updateamtypeuiconfig.ConvertAmTypeUiconfigResult;
import com.tiptech.updatedelaymin.UpdateDelayMin;
import com.tiptech.updatenctype.NcTypeUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.slf4j.MDC;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Comparator;
import java.util.List;
import java.util.TimeZone;
import java.util.stream.Collectors;
import java.util.stream.Stream;

public class Migrator {

    private static final Logger log = LoggerFactory.getLogger(Migrator.class);

    private final ConnectionSettings cs;
    private final Path tipqaDir;
    private final SqlUpdateTracker tracker;
    private final SqlplusRunner sqlplus;
    private final TriggerManager triggers;

    private boolean anyErrors = false;

    public Migrator(ConnectionSettings cs, Path tipqaDir) {
        this.cs = cs;
        this.tipqaDir = tipqaDir;
        this.tracker = new SqlUpdateTracker(cs);
        this.sqlplus = new SqlplusRunner(TimeZone.getDefault().getID());
        this.triggers = new TriggerManager(cs);
    }

    public int runUpdate() throws Exception {
        Path updateDir = resolveScriptDir("Update");
        if (updateDir == null) {
            log.error("Could not find Update/oracle scripts under {}. Tried:\n" +
                            "  {}/WEB-INF/database_scripts/Update/oracle\n" +
                            "  {}/database/Update/oracle\n" +
                            "  {}/Update/oracle",
                    tipqaDir, tipqaDir, tipqaDir, tipqaDir);
            return 1;
        }

        log.info("Starting update from {}", updateDir);
        triggers.disableAll();

        try {
            Path updatePrep = updateDir.resolve("update_prep.sql");
            if (Files.isRegularFile(updatePrep)) {
                runScript(updatePrep);
            }

            Path preDir = updateDir.resolve("pre_update_sql");
            if (Files.isDirectory(preDir)) {
                for (Path script : listSqlFiles(preDir)) {
                    String fileName = script.getFileName().toString();
                    if (("m220722b.sql".equals(fileName) || "o220722b.sql".equals(fileName))
                            && tracker.isAlreadyExecuted(stripSqlExt(fileName))) {
                        log.info("Skipped: {}", fileName);
                        continue;
                    }
                    runScript(script);
                }
            }

            TmPersonnelMasterUtil personnelUtil = new TmPersonnelMasterUtil();
            MigrateSrAttachmentUtil srAttachUtil = new MigrateSrAttachmentUtil();

            for (Path script : listSqlFiles(updateDir)) {
                String fileName = script.getFileName().toString();
                String baseName = stripSqlExt(fileName);

                MDC.put("script", fileName);
                try {
                    if ("m220722b.sql".equals(fileName) || "o220722b.sql".equals(fileName)) {
                        if (tracker.isAlreadyExecuted(baseName)) {
                            log.info("Skipped: {}", fileName);
                            continue;
                        }
                    }

                    if (fileName.contains("221219b")
                            && personnelUtil.duplicatePersonnelIdExists(cs)) {
                        log.warn(personnelUtil.getDuplicatePersonnelIdWarningMessage(fileName));
                        anyErrors = true;
                        continue;
                    }
                    if (fileName.contains("o240328b")
                            && personnelUtil.duplicatePersonnelIdExistsInTmPersonnel(cs)) {
                        log.warn(personnelUtil.getCaseSensitiveDuplicatePersonnelIdWarningMessage(fileName));
                        anyErrors = true;
                        continue;
                    }

                    if (fileName.contains("211119a")) {
                        new ConvertAmTypeUiconfigResult().convertAmTypeResult(cs, "211119a");
                    }
                    if (fileName.contains("240619b")) {
                        if (handle240619b(srAttachUtil)) continue;
                    }
                    if (fileName.contains("250318a")
                            && !tracker.isAlreadyExecuted(baseName)) {
                        new NcTypeUtil().migrateNcTypesFromMbuBu(cs);
                    }
                    if (fileName.contains("250325a")
                            && !tracker.isAlreadyExecuted(baseName)) {
                        new SyncRiToolUsage().syncOldData(cs);
                    }

                    runScript(script);

                } catch (Exception ex) {
                    log.error("Error processing {}: {}", fileName, ex.getMessage(), ex);
                    anyErrors = true;
                } finally {
                    MDC.remove("script");
                }
            }

            log.info("Running post-update handlers");
            try {
                new UpdateDelayMin().updateDelayMin(cs);
            } catch (Exception ex) {
                log.error("UpdateDelayMin failed: {}", ex.getMessage(), ex);
                anyErrors = true;
            }
            try {
                new ConvertRiResult().convertRiResult(cs);
            } catch (Exception ex) {
                log.error("ConvertRiResult failed: {}", ex.getMessage(), ex);
                anyErrors = true;
            }

        } finally {
            triggers.enableAll();
        }

        if (anyErrors) {
            log.error("Update completed with errors. Exit 1.");
            return 1;
        }
        log.info("Update completed successfully.");
        return 0;
    }

    public int runCreate(String schemaType) throws Exception {
        log.info("Starting create (schema-type={})", schemaType);
        CreateDatabaseActionListeners.createDatabaseTablesFromHibernateFiles(cs);

        Path seedDir = resolveScriptDir(schemaType);
        if (seedDir == null) {
            log.error("Could not find {}/oracle under {}", schemaType, tipqaDir);
            return 1;
        }
        log.info("Running seed scripts from {}", seedDir);

        Path seedUpdatePrep = seedDir.resolve("update_prep.sql");
        if (Files.isRegularFile(seedUpdatePrep)) {
            runScript(seedUpdatePrep);
        }

        for (Path script : listSqlFiles(seedDir)) runScript(script);

        int updateResult = runUpdate();
        return anyErrors || updateResult != 0 ? 1 : 0;
    }

    private boolean handle240619b(MigrateSrAttachmentUtil srAttachUtil) throws Exception {
        if (tracker.isAlreadyExecuted("o240619b")) {
            log.info("Skipped: o240619b.sql");
            return true;
        }
        try {
            if (tracker.isAlreadyExecuted("o200327b")) {
                if (!srAttachUtil.isAttachmentExistsInSrCritBeforeMigration(cs)) {
                    srAttachUtil.transferAttachmentsAfterMigration(cs);
                }
            } else {
                srAttachUtil.executeSRAttachmentMigration(cs);
            }
        } catch (Exception ex) {
            log.error("240619b handler failed: {}", ex.getMessage(), ex);
            anyErrors = true;
        }
        return false;
    }

    private void runScript(Path script) throws Exception {
        boolean ok = sqlplus.execute(cs, script);
        if (!ok) anyErrors = true;
    }

    private static List<Path> listSqlFiles(Path dir) throws IOException {
        try (Stream<Path> stream = Files.list(dir)) {
            return stream
                    .filter(Files::isRegularFile)
                    .filter(p -> p.getFileName().toString().toLowerCase().endsWith(".sql"))
                    .filter(p -> !"driver_script.sql".equalsIgnoreCase(p.getFileName().toString()))
                    .sorted(Comparator.comparing(p -> p.getFileName().toString()))
                    .collect(Collectors.toList());
        }
    }

    private static String stripSqlExt(String name) {
        return name.toLowerCase().endsWith(".sql") ? name.substring(0, name.length() - 4) : name;
    }

    private Path resolveScriptDir(String name) {
        Path[] candidates = {
                tipqaDir.resolve("WEB-INF").resolve("database_scripts").resolve(name).resolve("oracle"),
                tipqaDir.resolve("database").resolve(name).resolve("oracle"),
                tipqaDir.resolve(name).resolve("oracle")
        };
        for (Path c : candidates) if (Files.isDirectory(c)) return c;
        return null;
    }
}
