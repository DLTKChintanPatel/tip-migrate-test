package com.tiptech.cleandbtool.controllers;

import com.tiptech.cleandbtool.dto.ConnectionSettings;
import com.tiptech.cleandbtool.entities.Settings;
import com.tiptech.cleandbtool.entities.enums.Enums;
import com.tiptech.cleandbtool.interfaces.CommonTaskIF;
import com.tiptech.cleandbtool.repositories.DataConversionToolRepository;
import com.tiptech.cleandbtool.services.ConnectToDatabaseService;
import com.tiptech.cleandbtool.services.DataConversionProcessService;
import com.tiptech.cleandbtool.utils.Log;
import com.tiptech.cleandbtool.utils.Utils;
import com.tiptech.cleandbtool.views.uielements.CurrentActionLabel;
import com.tiptech.cleandbtool.views.uielements.DetailedLogButton;
import com.tiptech.cleandbtool.views.uielements.DirectoryTextBox;
import com.tiptech.cleandbtool.views.uielements.FileChooserButton;
import com.tiptech.cleandbtool.views.uielements.InfoIconButton;
import com.tiptech.cleandbtool.views.uielements.StartProcessButton;
import com.tiptech.cleandbtool.views.uielements.dataconvtool.BUComboBox;
import com.tiptech.cleandbtool.views.uielements.dataconvtool.DataConversionChatWindowLog;
import com.tiptech.cleandbtool.views.uielements.dataconvtool.DataConversionProgressBar;
import com.tiptech.cleandbtool.views.uielements.dataconvtool.ProcessPaneForDataConvTool;
import com.tiptech.cleandbtool.views.uielements.dataconvtool.UploadCVSAndDbDetailedLogPane;
import javafx.application.Platform;
import javafx.concurrent.Task;
import javafx.scene.control.Button;
import javafx.scene.control.ListView;
import javafx.scene.control.TextArea;
import javafx.scene.control.TextField;
import javafx.scene.layout.AnchorPane;
import javafx.scene.layout.HBox;
import javafx.stage.FileChooser;
import javafx.stage.Stage;

import java.io.File;

import static java.util.Objects.isNull;

public class DataConversionToolController implements CommonTaskIF {
    Button fileChooser;
    TextField directoryTxtBox;
    AnchorPane convToolMainAnchorPane;
    InfoIconButton infoIconButton;
    BUComboBox buComboBox;
    DataConversionToolRepository dataConversionToolRepository;
    DataConversionProgressBar dataConversionProgressBar;
    CurrentActionLabel currentActionLabel;
    StartProcessButton startProcessButton;
    DetailedLogButton detailedLogButton;
    ListView<HBox> uploadedCSVFilesListView;
    DataConversionChatWindowLog dataConversionChatWindowLog;
    ConnectToDatabaseService connectToDatabaseService;
    ConnectionSettings currentConnectionSettings;

    final double scaleValue = Settings.SCALE_VALUE;
    String selectedBusinessUnit;
    LogDetailsController logDetailsController;
    StringBuilder detailedLogScreenText;
    Task<Void> logTask;

    public AnchorPane initialize() {
        LogDetailForDataConversion.logForDataConversionController = this;
        initializeLogWindow();
        detailedLogScreenText = new StringBuilder();
        convToolMainAnchorPane = getDataConversionToolView();
        dataConversionToolRepository = new DataConversionToolRepository();
        connectToDatabaseService = new ConnectToDatabaseService();
        String directory = Utils.getIniDirectoryForDataConvTab();
        if(!directory.isEmpty()) {
            Settings.directoryOfIniForDataConvTab = directory;
            directoryTxtBox.setText(directory);
        }
//        List<String> csvFileDirectoryList = Utils.getDirectoryOfCSVFilesForDataConvTab();
//        if (csvFileDirectoryList != null && !csvFileDirectoryList.isEmpty()) {
//            Settings.directoryOfCSVFilesForDataConvTab = csvFileDirectoryList;
//            dataConversionChatWindowLog.setWrapText(true);
//            String showText = "";
//            for (String csvFileDirectory : csvFileDirectoryList) {
//                showText += csvFileDirectory + "\n";
//            }
//            dataConversionChatWindowLog.setText(showText);
//        }
        this.currentConnectionSettings = connectToDatabaseService.checkConnection();
        if (!isNull(this.currentConnectionSettings)) {
            LogDetailForDataConversion.appendLineBreak();
            LogDetailForDataConversion.appendLog("Connected to Database: " + currentConnectionSettings.getDatabaseName());
        }
        return convToolMainAnchorPane;
    }

    public AnchorPane getDataConversionToolView() {
        AnchorPane convAnchorPane = new AnchorPane();
        fileChooser = new FileChooserButton(scaleValue, Enums.TAB_NAME.DATA_CONVERSION_TOOL.getValue());
        directoryTxtBox = new DirectoryTextBox(scaleValue, Enums.TAB_NAME.DATA_CONVERSION_TOOL.getValue());
        infoIconButton = new InfoIconButton(scaleValue, Enums.TAB_NAME.DATA_CONVERSION_TOOL.getValue());

        fileChooser.setOnAction(event -> chooseTipDirectory());

        UploadCVSAndDbDetailedLogPane uploadCSVAndDbDetailedLogPane = new UploadCVSAndDbDetailedLogPane(scaleValue);
        ProcessPaneForDataConvTool processPaneForDataConvTool = new ProcessPaneForDataConvTool(scaleValue);
        initializeChildNodesOfUploadCSVAndDbLogPane(uploadCSVAndDbDetailedLogPane);
        initializeChildNodesOfProcessPane(processPaneForDataConvTool);

        convAnchorPane.getChildren().addAll(fileChooser, directoryTxtBox, infoIconButton,
                uploadCSVAndDbDetailedLogPane, processPaneForDataConvTool);
        return convAnchorPane;
    }

    public void initializeChildNodesOfUploadCSVAndDbLogPane(UploadCVSAndDbDetailedLogPane uploadCSVAndDbDetailedLogPane) {
        buComboBox = uploadCSVAndDbDetailedLogPane.getBuComboBox();
        uploadedCSVFilesListView = uploadCSVAndDbDetailedLogPane.getUploadedCSVFilesListView();
        dataConversionChatWindowLog = uploadCSVAndDbDetailedLogPane.getDataConversionChatWindowLog();
    }

    public void initializeChildNodesOfProcessPane(ProcessPaneForDataConvTool processPaneForDataConvTool) {
        dataConversionProgressBar = processPaneForDataConvTool.getDataConversionProgressBar();
        currentActionLabel = processPaneForDataConvTool.getCurrentActionLabel();
        startProcessButton = processPaneForDataConvTool.getStartProcessButton();
        detailedLogButton = processPaneForDataConvTool.getDetailedLogButton();
        startProcessButton.setOnAction(event -> startProcessClicked());
        detailedLogButton.setOnAction(event -> detailedLogButtonClicked());
    }

    public void chooseTipDirectory() {
        Stage stage = (Stage) fileChooser.getScene().getWindow();
        FileChooser fc = new FileChooser();
        File selectedFile = fc.showOpenDialog(stage);
        if (!isNull(selectedFile)) {
            directoryTxtBox.setText(selectedFile.getAbsolutePath());
            Utils.saveDirectoryOfIniForDataConvTab(selectedFile.getAbsolutePath());
        }
    }

    public void startProcessClicked() {
        System.out.println(uploadedCSVFilesListView.getItems().size());
        currentActionLabel.setDisable(false);
//        startProcessButton.setDisable(true);
        detailedLogButton.setDisable(false);
//        fileChooser.setDisable(true);
//        mainMenuBar.setDisable(true);
        System.out.println(Settings.directoryOfIniForDataConvTab);
        selectedBusinessUnit = (String) buComboBox.getValue();
        dataConversionProgressBar.setProgress(0);
        DataConversionProcessService dataConversionProcessService = new DataConversionProcessService(selectedBusinessUnit, dataConversionProgressBar);
        dataConversionProcessService.startProcess();
        startLogThread();
    }

    public void updateDetailsLogScreen(String logText) {
        detailedLogScreenText.append(logText);
    }

    public void processFinished() {
        String text = "Process Finished!";
        LogDetailForDataConversion.appendLog(text);
        LogDetailForDataConversion.appendLineBreak();
        //For making sure all the log is written in the detailed log screen.
        try {
            Thread.sleep(100);
            logTask = null;
        } catch (InterruptedException e) {
            e.printStackTrace();
        }
    }
    public void detailedLogButtonClicked() {
        logDetailsController.start();
    }

    private void initializeLogWindow() {
        logDetailsController = new LogDetailsController(Enums.TAB_NAME.DATA_CONVERSION_TOOL.getValue());
    }

    private void startLogThread() {
        logTask = new Task<Void>() {
            @Override
            protected Void call() throws Exception {
                while (true) {
                    Thread.sleep(100);
                    if (detailedLogScreenText.length() > 0) {
                        Platform.runLater(() -> {
                            logDetailsController.populateLog(detailedLogScreenText.toString() + "\n");
                            detailedLogScreenText.setLength(0);
                        });
                    }
                }
            }
        };
        new Thread(logTask).start();
    }

    public void updateBeforeProcess(String partNumber, String businessUnit, String module) {
        String text = "Data conversion Processing Part Number: " + partNumber + " and Business Unit: "+ businessUnit + " for Module: " + module;
        LogDetailForDataConversion.appendLog(text);
    }

    public void updateAfterProcess(boolean isCompleted, String moduleName, String elapsedTime) {
        String text = "Data conversion Process for Module: " + moduleName;
        text += isCompleted ? "... Completed." : "... Failed";
        text += "\n  " + elapsedTime;
        LogDetailForDataConversion.appendLog(text);
    }
}
