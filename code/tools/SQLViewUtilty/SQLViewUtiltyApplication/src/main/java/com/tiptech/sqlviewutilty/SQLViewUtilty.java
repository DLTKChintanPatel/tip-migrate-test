package com.tiptech.sqlviewutilty;

import com.tiptech.sqlviewutilty.controllers.MainWindowController;
import javafx.application.Application;
import javafx.stage.Stage;

public class SQLViewUtilty extends Application {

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
