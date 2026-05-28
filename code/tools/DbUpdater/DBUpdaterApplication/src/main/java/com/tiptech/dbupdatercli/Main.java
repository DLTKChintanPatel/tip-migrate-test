package com.tiptech.dbupdatercli;

import com.tiptech.dbupdatercli.cli.CreateCommand;
import com.tiptech.dbupdatercli.cli.UpdateCommand;
import com.tiptech.dbupdaterapplication.Log;
import com.tiptech.dbupdaterapplication.MainMenu;
import picocli.CommandLine;
import picocli.CommandLine.Command;

@Command(
        name = "tip-db-updater",
        mixinStandardHelpOptions = true,
        version = "1.0.0",
        description = "Headless TIP database migrator (Oracle only).",
        subcommands = { CreateCommand.class, UpdateCommand.class }
)
public class Main {
    public static void main(String[] args) {
        System.setProperty("org.jboss.logging.provider", "slf4j");
        System.setProperty("log4j2.StatusLoggerLevel", "OFF");
        System.setProperty("log4j2.disable.jmx", "true");
        MainMenu.initForHeadless();
        Log.initForHeadless();
        int exitCode = new CommandLine(new Main()).execute(args);
        System.exit(exitCode);
    }
}
