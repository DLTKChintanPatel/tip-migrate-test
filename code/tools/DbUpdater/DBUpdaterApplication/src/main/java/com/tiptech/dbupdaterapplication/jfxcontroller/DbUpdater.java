// LINT_TAG 540D48CF9B0EA66D15788F8174FBC9BFB73555F823A2709641B2BC2C507994C3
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
