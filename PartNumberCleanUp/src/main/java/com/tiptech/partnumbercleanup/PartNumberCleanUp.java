package com.tiptech.partnumbercleanup;

import com.tiptech.partnumbercleanup.controllers.MainWindowController;
import javafx.application.Application;
import javafx.stage.Stage;

/**
 *
 * @author arifin
 */
public class PartNumberCleanUp extends Application {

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
