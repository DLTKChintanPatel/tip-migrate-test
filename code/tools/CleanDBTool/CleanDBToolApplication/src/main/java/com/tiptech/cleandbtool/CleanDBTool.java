// LINT_TAG 389E8EBE9E04D01AE16C30539BE8911E5661FA145CB01E4ED273D2A3080AE8C4
package com.tiptech.cleandbtool;

import com.tiptech.cleandbtool.controllers.MainWindowController;
import javafx.application.Application;
import javafx.stage.Stage;

public class CleanDBTool extends Application {

    @Override
    public void start(Stage stage) throws Exception {
        (new MainWindowController()).start(stage);
    }

    /**
     * @param args the command line arguments
     */
    public static void main(String[] args) {
        launch(args);
    }

}
