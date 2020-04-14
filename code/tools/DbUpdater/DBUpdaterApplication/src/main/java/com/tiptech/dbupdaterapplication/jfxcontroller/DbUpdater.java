// LINT_TAG D250CD0B5017A0AB8DD64E568F91E66D1605E926C37DAB32787520EBB479AA78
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
