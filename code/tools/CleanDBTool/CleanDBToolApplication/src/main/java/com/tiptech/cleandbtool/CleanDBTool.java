// LINT_TAG E88E11310EF4167C1217A3A5BADED34C1B08B3A0F1FF9EA519C8EF3A72067AA9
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
