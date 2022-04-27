package com.tiptech.cleandbtool.views.uielements.dataconvtool;

import com.tiptech.cleandbtool.controllers.LogDetailForDataConversion;
import com.tiptech.cleandbtool.entities.Settings;
import com.tiptech.cleandbtool.utils.Utils;
import javafx.application.Platform;
import javafx.scene.control.Label;
import javafx.scene.control.ListView;
import javafx.scene.layout.HBox;


public class DataConversionChatWindowLog extends ListView<HBox> {
    private static DataConversionChatWindowLog dataConversionChatWindowLog;
    private final double scaleValue = Settings.SCALE_VALUE;

    private DataConversionChatWindowLog() {
        this.setPrefSize(570.0*scaleValue, 330.0*scaleValue);
        this.setLayoutX(220.0*scaleValue);
        this.setLayoutY(35.0*scaleValue);
    }

    public static DataConversionChatWindowLog getInstance() {
        if (dataConversionChatWindowLog == null) {
            dataConversionChatWindowLog = new DataConversionChatWindowLog();
        }
        return dataConversionChatWindowLog;
    }

    public void addLogInDataConvChatWindow(String log) {
        populateAddedLogInWindow(log);
    }

    public void addLogInBothDataConvChatAndDetailWindow(String log) {
        populateAddedLogInWindow(log);
        LogDetailForDataConversion.appendLog(log);
    }

    private void populateAddedLogInWindow(String log) {
        HBox hBox = new HBox();
        hBox.setSpacing(10.0*scaleValue);
        Label timestampLabel = new Label(Utils.getCurrentTimeStamp());
        timestampLabel.setPrefWidth(90*scaleValue);
        timestampLabel.setMinWidth(USE_PREF_SIZE);
        timestampLabel.setWrapText(true);
        Label logLabel = new Label(log);
        logLabel.setWrapText(true);
        hBox.getChildren().addAll(timestampLabel, logLabel);
        Platform.runLater(() -> dataConversionChatWindowLog.getItems().add(hBox));
    }
}
