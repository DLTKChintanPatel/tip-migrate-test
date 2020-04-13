// LINT_TAG D41F7FE06E5C6ED4FBAB5A43E9E9ADDDEF8752EA4BFC265C34A2597467E7F1C4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.dbupdaterapplication.jfxcontroller;

import javafx.application.Application;
import javafx.stage.Stage;

/**
 *
 * @author arifin
 */
public class DbUpdater extends Application {
    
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
