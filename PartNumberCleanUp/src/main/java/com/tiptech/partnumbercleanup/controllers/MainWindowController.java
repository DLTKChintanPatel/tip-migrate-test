package com.tiptech.partnumbercleanup.controllers;

import com.jfoenix.controls.JFXButton;
import com.jfoenix.controls.JFXTextField;

import java.io.File;
import java.net.URL;
import java.util.ResourceBundle;

import com.tiptech.partnumbercleanup.services.ProcessThreadService;
import javafx.event.ActionEvent;
import javafx.fxml.FXML;
import javafx.fxml.FXMLLoader;
import javafx.fxml.Initializable;
import javafx.scene.Parent;
import javafx.scene.Scene;
import javafx.scene.control.Label;
import javafx.scene.image.Image;
import javafx.scene.layout.AnchorPane;
import javafx.scene.layout.StackPane;
import javafx.stage.FileChooser;
import javafx.stage.Stage;
import com.tiptech.partnumbercleanup.uielements.RingProgressIndicator;

public class MainWindowController implements Initializable {

    //private ConnectToDatabaseController connectToDb;

    @FXML
    JFXButton connectButton;

    @FXML
    JFXButton fileChooser;

    @FXML
    JFXTextField direcotryTxtBox;

    @FXML
    StackPane progressStackPane;

    @FXML
    JFXTextField currentAction;

    @FXML
    JFXButton detailedLogButton;

    @FXML
    Label currentActionLabel;

    @FXML
    AnchorPane mainAnchorPane;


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
    public void startProcessClicked(ActionEvent event) throws Exception {
        currentActionLabel.setVisible(true);
        currentAction.setVisible(true);
        detailedLogButton.setVisible(true);
        RingProgressIndicator ringProgressIndicator = new RingProgressIndicator();
        ringProgressIndicator.setMinSize(300, 300);
        ringProgressIndicator.setInnerCircleRadius(300);
//        ringProgressIndicator.makeIndeterminate();
        progressStackPane.getChildren().add(ringProgressIndicator);
        ProcessThreadService processThread = new ProcessThreadService(ringProgressIndicator, currentAction);
        processThread.start();
    }


    @Override
    public void initialize(URL url, ResourceBundle rb) {
        // TODO
    }

    public void start(Stage stage) throws Exception {

        Parent root = FXMLLoader.load(
                getClass().getClassLoader().getResource("views/MainWindow.fxml"));
        Scene scene = new Scene(root);
        stage.setScene(scene);

        Image icon = new Image("/images/TIPQA.png");
        if (icon != null) {
            stage.getIcons().add(icon);
        }
        stage.setTitle("TipQA Part Number Cleanup");

        stage.show();
    }

}
