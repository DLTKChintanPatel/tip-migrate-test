package com.tiptech.cleandbtool.controllers;

import com.jfoenix.controls.JFXButton;
import com.jfoenix.controls.JFXTextField;

import java.io.File;
import java.net.URL;
import java.util.ResourceBundle;

import com.tiptech.cleandbtool.services.ConnectToDatabaseService;
import com.tiptech.cleandbtool.services.ProcessThreadService;
import javafx.event.ActionEvent;
import javafx.fxml.FXML;
import javafx.fxml.FXMLLoader;
import javafx.fxml.Initializable;
import javafx.scene.Parent;
import javafx.scene.Scene;
import javafx.scene.control.Label;
import javafx.scene.control.MenuBar;
import javafx.scene.control.MenuItem;
import javafx.scene.image.Image;
import javafx.scene.layout.AnchorPane;
import javafx.scene.layout.StackPane;
import javafx.stage.FileChooser;
import javafx.stage.Stage;
import com.tiptech.cleandbtool.uielements.RingProgressIndicator;

public class MainWindowController implements Initializable {

    //private ConnectToDatabaseController connectToDb;

    @FXML
    MenuBar mainMenuBar;

    @FXML
    MenuItem editConnectionMenuItem;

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
    Label totalPartNumberLabel;

    ConnectToDatabaseService connectToDatabaseService;

    @FXML
    public void editConnectionClicked(ActionEvent event) throws Exception {
        Stage stage = (Stage) mainMenuBar.getScene().getWindow();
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
        currentActionLabel.setDisable(false);
        currentAction.setDisable(false);
        detailedLogButton.setDisable(false);
        if (progressStackPane.getChildren().size() > 0) {
            progressStackPane.getChildren().clear();
        }
        RingProgressIndicator ringProgressIndicator = new RingProgressIndicator();
        ringProgressIndicator.setMinSize(300, 300);
        ringProgressIndicator.setInnerCircleRadius(300);
        ringProgressIndicator.setTotal(70000);
//        ringProgressIndicator.makeIndeterminate();
        progressStackPane.getChildren().add(ringProgressIndicator);
//        overallProgressBar.setSkin(new JFXProgressBarSkin(overallProgressBar));
        ProcessThreadService processThread = new ProcessThreadService(ringProgressIndicator, currentAction);
        processThread.start();
    }
    @FXML
    public void detailedLogButtonClicked(ActionEvent event) throws Exception {
        Stage stage = (Stage) detailedLogButton.getScene().getWindow();
        (new LogDetailsController()).start(stage);
    }


    @Override
    public void initialize(URL url, ResourceBundle rb) {
//        totalPartNumberLabel.setVisible(false);
//        currentActionLabel.setDisable(true);
//        currentAction.setDisable(true);
//        detailedLogButton.setDisable(true);
        connectToDatabaseService = new ConnectToDatabaseService();
        connectToDatabaseService.checkConnection();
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
