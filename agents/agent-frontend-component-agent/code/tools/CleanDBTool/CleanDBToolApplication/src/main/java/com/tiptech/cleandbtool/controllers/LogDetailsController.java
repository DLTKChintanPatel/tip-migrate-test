package com.tiptech.cleandbtool.controllers;

import com.tiptech.cleandbtool.entities.Settings;
import com.tiptech.cleandbtool.entities.enums.Enums;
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

    public LogDetailsController(String tabName) {
        initialize(tabName);
    }

    public void initUiElements() {

        this.scaleValue = Settings.SCALE_VALUE;
        mainAnchorPane = new AnchorPane();
        mainAnchorPane.setMaxSize(550.0 * scaleValue, 550.0 * scaleValue);
        mainAnchorPane.setMinSize(550.0 * scaleValue, 550.0 * scaleValue);

        logTopLabel = new Label();
        logTopLabel.setAlignment(Pos.CENTER);
        logTopLabel.setStyle("-fx-font-weight: bold;-fx-font-size: 14px;");
        AnchorPane.setTopAnchor(logTopLabel, 40.0 * scaleValue);
        AnchorPane.setRightAnchor(logTopLabel, 150.0 * scaleValue);
        AnchorPane.setLeftAnchor(logTopLabel, 150.0 * scaleValue);

        logAnchorPane = new AnchorPane();
        logAnchorPane.setStyle("-fx-background-color: FFFFFF;" + Enums.BORDER_COLOR.GRAY_BORDER_COLOR.getValue());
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

    public void initialize(String tabName) {
        initUiElements();
        logTextArea.setEditable(false);
        logStage = new Stage();
        Scene scene = new Scene(mainAnchorPane);
        logStage.setScene(scene);
        Image icon = new Image("/images/DeltekTip.png");
        logStage.getIcons().add(icon);
        setLogTopLabelAndLogStageName(tabName);
    }

    public void populateLog(String text) {
        logTextArea.appendText(text);
    }

    public void start() {
        logStage.show();
    }

    private void setLogTopLabelAndLogStageName(String tabName) {
        if (tabName.equals(Enums.TAB_NAME.DATA_CONVERSION_TOOL.getValue())) {
            logTopLabel.setText("Data Conversion Log Details");
            logStage.setTitle("Data Conversion Log Details");
        } else if (tabName.equals(Enums.TAB_NAME.PART_NUMBER_CLEANUP.getValue())) {
            logTopLabel.setText("Part Number Log Details");
            logStage.setTitle("Part Number Log Details");
        }
    }
}
