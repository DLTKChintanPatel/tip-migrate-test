// LINT_TAG 8BF629D4F7FFD6B34C46DA5415E41550D5FD1257E0B5791F7EFB381290FA161B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.dbupdaterapplication.jfxcontroller;

import java.net.URL;
import java.util.ResourceBundle;

import com.jfoenix.controls.JFXTabPane;
import javafx.fxml.FXML;
import javafx.fxml.FXMLLoader;
import javafx.fxml.Initializable;
import javafx.scene.Parent;
import javafx.scene.Scene;
import javafx.scene.control.Tab;
import javafx.scene.image.Image;
import javafx.stage.Modality;
import javafx.stage.Stage;

/**
 * FXML Controller class
 *
 * @author arifin
 */
public class CreateNewDatabaseController implements Initializable {

    @FXML
    JFXTabPane createConnectionTabPane;

    @FXML
    Tab databaseOptionTab;

    @FXML
    Tab summaryTab;

    @FXML
    Tab connectionTab;
    /**
     * Initializes the controller class.
     */
    @Override
    public void initialize(URL url, ResourceBundle rb) {
        connectionTab.setDisable(false);
        summaryTab.setDisable(true);
        databaseOptionTab.setDisable(true);
    }

    public void start(Stage window) throws Exception {

        Stage newWindow = new Stage();
        
        //Create scence
        Parent root = FXMLLoader.load(
                getClass().getClassLoader().getResource("fxml/CreateNewDatabase.fxml"));
        Scene scene = new Scene(root);
        newWindow.setResizable(false);
        newWindow.setScene(scene);
        
        //Make it as modal
        newWindow.initModality(Modality.WINDOW_MODAL);
        newWindow.initOwner(window);

        //Update header of stage
        newWindow.setTitle("Connect to a database");
        Image icon = new Image("/Images/DeltekTip.png");
        if (icon != null) {
            newWindow.getIcons().add(icon);
        }
        newWindow.show();
    }
}
