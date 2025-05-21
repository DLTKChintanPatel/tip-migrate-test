package com.tiptech.dbupdaterapplication;

import javax.swing.JOptionPane;
import java.awt.Component;
import java.io.File;

public  class DbUpdaterHelper {
    public static boolean checkTipQADirectory(Component component, String action, boolean showWarning) {
        if (action.equals("create") || action.equals("update") || action.equals("compare") || action.equals("versionCheck")) {
            String dbScripts = Settings.directory
                    + File.separator
                    + "WEB-INF"
                    + File.separator
                    + "database_scripts";

            File dbUpdaterFolder = new File(dbScripts);
            boolean dbUpdaterFolderExist = dbUpdaterFolder.exists();
            if(!dbUpdaterFolderExist && showWarning) {
                JOptionPane.showMessageDialog(component,
                        "TipQA directory is not set. Check Manual Install checkbox and choose the TipQAWeb directory." + dbScripts,
                        "Error",
                        JOptionPane.ERROR_MESSAGE);

            }
            return dbUpdaterFolderExist;
        }
        return true;
    }
}
