package com.tiptech.dbupdatercli.cli;

import com.tiptech.dbupdatercli.Migrator;
import com.tiptech.dbupdaterapplication.ConnectionSettings;
import com.tiptech.dbupdaterapplication.Settings;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import picocli.CommandLine.Command;
import picocli.CommandLine.Mixin;

import java.nio.file.Path;
import java.util.concurrent.Callable;

@Command(name = "update", description = "Run TIP Update scripts against an Oracle DB.",
        mixinStandardHelpOptions = true)
public class UpdateCommand implements Callable<Integer> {

    private static final Logger log = LoggerFactory.getLogger(UpdateCommand.class);

    @Mixin
    private ConnectionOptions opts;

    @Override
    public Integer call() throws Exception {
        log.info("UpdateCommand starting. tipqa-dir={}, username={}", opts.tipqaDir, opts.username);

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
        return migrator.runUpdate();
    }
}
