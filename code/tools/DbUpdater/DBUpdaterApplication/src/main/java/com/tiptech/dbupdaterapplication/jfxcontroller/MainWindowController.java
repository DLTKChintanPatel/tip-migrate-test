// LINT_TAG ED8634A58D35E9053F47818A0DC6681043FCAFC55C95E8B1EC0C4B18097E26A4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.dbupdaterapplication.jfxcontroller;

import com.jfoenix.controls.JFXButton;
import com.jfoenix.controls.JFXTextField;
import java.io.File;
import java.net.URL;
import java.util.ResourceBundle;
import javafx.event.ActionEvent;
import javafx.fxml.FXML;
import javafx.fxml.FXMLLoader;
import javafx.fxml.Initializable;
import javafx.scene.Parent;
import javafx.scene.Scene;
import javafx.scene.image.Image;
import javafx.stage.FileChooser;
import javafx.stage.Stage;

public class MainWindowController implements Initializable {

    //private ConnectToDatabaseController connectToDb;

    @FXML
    JFXButton connectButton;

    @FXML
    JFXButton fileChooser;
    
    @FXML
    JFXTextField direcotryTxtBox;

    @FXML
    JFXButton compareDatabaseBtn;

    @FXML
    JFXButton applyLicenceBtn;
    
    @FXML
    JFXButton createNewBtn;
    
    //private Stage mainStage;

    @FXML
    public void connectButtonClicked(ActionEvent event) throws Exception {
        Stage stage = (Stage) connectButton.getScene().getWindow();
        (new ConnectToDatabaseController()).start(stage);
    }
    
    @FXML
    public void chooseTipDirectory(ActionEvent event) throws Exception {
        Stage stage = (Stage) fileChooser.getScene().getWindow();
        FileChooser fc = new FileChooser();
        File selectedFile = fc.showOpenDialog(stage);
        
        direcotryTxtBox.setText(selectedFile.getAbsolutePath());
    }
    
    @FXML
    public void createNewClicked(ActionEvent event) throws Exception {
        Stage stage = (Stage) createNewBtn.getScene().getWindow();
        (new CreateNewDatabaseController()).start(stage);
    }


    @Override
    public void initialize(URL url, ResourceBundle rb) {
        // TODO
    }

    public void start(Stage stage) throws Exception {

        Parent root = FXMLLoader.load(
                getClass().getClassLoader().getResource("fxml/MainWindow.fxml"));
        Scene scene = new Scene(root);
        stage.setScene(scene);

        Image icon = new Image("/Images/TIPQA.png");
        if (icon != null) {
            stage.getIcons().add(icon);
        }
        stage.setTitle("TipQA DB Updater");

        stage.show();
    }

}
