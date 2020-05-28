package com.tiptech.cleandbtool.controllers;

import com.tiptech.cleandbtool.entities.Settings;
import javafx.geometry.Pos;
import javafx.scene.Scene;
import javafx.scene.control.Label;
import javafx.scene.control.TextArea;
import javafx.scene.image.Image;
import javafx.scene.layout.AnchorPane;
import javafx.stage.Stage;

public class LogDetailsController {
    TextArea logTextArea;
    AnchorPane mainAnchorPane;
    AnchorPane logAnchorPane;
    Double scaleValue;
    Label logTopLabel;
    Stage logStage;

    public LogDetailsController() {
        initialize();
    }

    public void initUiElements() {

        this.scaleValue = Settings.SCALE_VALUE;
        mainAnchorPane = new AnchorPane();
        mainAnchorPane.setMaxSize(550.0 * scaleValue, 550.0 * scaleValue);
        mainAnchorPane.setMinSize(550.0 * scaleValue, 550.0 * scaleValue);

        logTopLabel = new Label();
        logTopLabel.setText("Part Number Log Details");
        logTopLabel.setAlignment(Pos.CENTER);
        logTopLabel.setStyle("-fx-font-weight: bold;-fx-font-size: 14px;");
        AnchorPane.setTopAnchor(logTopLabel, 40.0 * scaleValue);
        AnchorPane.setRightAnchor(logTopLabel, 160.0 * scaleValue);
        AnchorPane.setLeftAnchor(logTopLabel, 160.0 * scaleValue);

        logAnchorPane = new AnchorPane();
        logAnchorPane.setStyle("-fx-background-color: FFFFFF;-fx-border-color: #D3D3D3;");
        AnchorPane.setTopAnchor(logAnchorPane, 90.0 * scaleValue);
        AnchorPane.setRightAnchor(logAnchorPane, 40.0 * scaleValue);
        AnchorPane.setLeftAnchor(logAnchorPane, 40.0 * scaleValue);
        AnchorPane.setBottomAnchor(logAnchorPane, 40.0 * scaleValue);

        logTextArea = new TextArea();
        logTextArea.setPrefSize(470.0 * scaleValue, 420.0 * scaleValue);
        logTextArea.setStyle("-fx-focus-color: transparent;");
        AnchorPane.setTopAnchor(logTextArea, 5.0 * scaleValue);
        AnchorPane.setRightAnchor(logTextArea, 5.0 * scaleValue);
        AnchorPane.setLeftAnchor(logTextArea, 5.0 * scaleValue);
        AnchorPane.setBottomAnchor(logTextArea, 5.0 * scaleValue);

        logAnchorPane.getChildren().addAll(logTextArea);

        mainAnchorPane.getChildren().addAll(logAnchorPane, logTopLabel);
    }

    public void initialize() {
        initUiElements();
        logTextArea.setEditable(false);
        logStage = new Stage();
        Scene scene = new Scene(mainAnchorPane);
        logStage.setScene(scene);
        Image icon = new Image("/images/TIPQA.png");
        logStage.getIcons().add(icon);
        logStage.setTitle("Part Number Log Details");
    }

    public void populateLog(String text) {
        logTextArea.appendText(text);
    }

    public void start() {

        logStage.show();
    }
}
