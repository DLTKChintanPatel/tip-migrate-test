package com.tiptech.dbupdatercli.cli;

import com.tiptech.dbupdatercli.Migrator;
import com.tiptech.dbupdaterapplication.ConnectionSettings;
import com.tiptech.dbupdaterapplication.Settings;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import picocli.CommandLine.Command;
import picocli.CommandLine.Mixin;
import picocli.CommandLine.Option;

import java.nio.file.Path;
import java.util.concurrent.Callable;

@Command(name = "create", description = "Create a fresh TIP schema (Hibernate hbm2ddl + seed scripts + Update scripts).",
        mixinStandardHelpOptions = true)
public class CreateCommand implements Callable<Integer> {

    private static final Logger log = LoggerFactory.getLogger(CreateCommand.class);

    @Mixin
    private ConnectionOptions opts;

    @Option(names = "--schema-type", defaultValue = "Default",
            description = "Seed-data variant: Default | Demo | Archives. Default: ${DEFAULT-VALUE}.")
    private String schemaType;

    @Override
    public Integer call() throws Exception {
        log.info("CreateCommand starting. tipqa-dir={}, username={}, schema-type={}",
                opts.tipqaDir, opts.username, schemaType);

        Settings.directory = opts.tipqaDir;
        Settings.currentDirectory = opts.tipqaDir;

        ConnectionSettings cs = new ConnectionSettings(
                opts.resolveConnectionString(),
                opts.username,
                opts.passwordArg,
                "",
                "oracle"
        );

        Migrator migrator = new Migrator(cs, Path.of(opts.tipqaDir));
        return migrator.runCreate(schemaType);
    }
}
