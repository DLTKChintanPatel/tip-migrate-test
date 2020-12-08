package com.tiptech.sqlviewutility.controllers;

import javafx.application.Application;
import javafx.stage.Stage;

public class StartController extends Application {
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
