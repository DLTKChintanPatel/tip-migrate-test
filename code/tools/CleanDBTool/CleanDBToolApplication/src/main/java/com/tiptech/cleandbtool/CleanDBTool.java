// LINT_TAG 7BF8781470E95C898A60E774341AF58C50387097F7F97A448C7E586C9A9C1883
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
