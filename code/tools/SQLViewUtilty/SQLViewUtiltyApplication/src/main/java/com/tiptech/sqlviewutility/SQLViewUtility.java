package com.tiptech.sqlviewutility;

import com.tiptech.sqlviewutility.controllers.MainWindowController;
import javafx.application.Application;
import javafx.stage.Stage;

public class SQLViewUtility extends Application {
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
