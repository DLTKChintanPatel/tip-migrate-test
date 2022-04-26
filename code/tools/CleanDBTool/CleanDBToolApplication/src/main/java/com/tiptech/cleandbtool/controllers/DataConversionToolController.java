package com.tiptech.cleandbtool.controllers;

import com.tiptech.cleandbtool.dto.ConnectionSettings;
import com.tiptech.cleandbtool.entities.Settings;
import com.tiptech.cleandbtool.entities.enums.Enums;
import com.tiptech.cleandbtool.interfaces.CommonTaskIF;
import com.tiptech.cleandbtool.services.ConnectToDatabaseService;
import com.tiptech.cleandbtool.services.DataConversionProcessService;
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
import com.tiptech.cleandbtool.views.uielements.dataconvtool.UploadCVSButton;
import javafx.application.Platform;
import javafx.beans.binding.Bindings;
import javafx.beans.binding.BooleanBinding;
import javafx.concurrent.Task;
import javafx.scene.control.Alert;
import javafx.scene.control.Button;
import javafx.scene.control.ButtonType;
import javafx.scene.control.ListView;
import javafx.scene.control.TextField;
import javafx.scene.input.DragEvent;
import javafx.scene.input.Dragboard;
import javafx.scene.layout.AnchorPane;
import javafx.scene.layout.HBox;
import javafx.scene.layout.Region;
import javafx.stage.FileChooser;
import javafx.stage.Modality;
import javafx.stage.Stage;
import org.ini4j.Ini;
import org.ini4j.Profile;

import java.io.File;
import java.util.Optional;

import static java.util.Objects.isNull;

public class DataConversionToolController implements CommonTaskIF {
    Button fileChooser;
    TextField directoryTxtBox;
    AnchorPane convToolMainAnchorPane;
    InfoIconButton infoIconButton;
    BUComboBox buComboBox;
    DataConversionProgressBar dataConversionProgressBar;
    CurrentActionLabel currentActionLabel;
    StartProcessButton startProcessButton;
    DetailedLogButton detailedLogButton;
    ListView<HBox> uploadedCSVFilesListView;
    DataConversionChatWindowLog dataConversionChatWindowLog;
    ConnectToDatabaseService connectToDatabaseService;
    ConnectionSettings currentConnectionSettings;
    UploadCVSButton uploadCVSButton;

    final double scaleValue = Settings.SCALE_VALUE;
    String selectedBusinessUnit;
    LogDetailsController logDetailsController;
    StringBuilder detailedLogScreenText;
    Task<Void> logTask;

    public AnchorPane initialize() {
        setupLogRelatedSettings();
        checkDbConnection();
        convToolMainAnchorPane = getDataConversionToolView();
        removeExistingUploadedCSVFiles();
        return convToolMainAnchorPane;
    }

    public void setupLogRelatedSettings() {
        LogDetailForDataConversion.logForDataConversionController = this;
        initializeLogWindow();
        detailedLogScreenText = new StringBuilder();
    }

    public void checkDbConnection() {
        connectToDatabaseService = new ConnectToDatabaseService();
        currentConnectionSettings = connectToDatabaseService.checkConnection();
        if (!isNull(currentConnectionSettings)) {
            LogDetailForDataConversion.appendLineBreak();
            LogDetailForDataConversion.appendLog("Connected to Database: " + currentConnectionSettings.getDatabaseName());
        }
    }

    public void removeExistingUploadedCSVFiles() {
        Utils.deleteAllCSVFileFromTipDirectory();
    }

    public AnchorPane getDataConversionToolView() {
        AnchorPane convAnchorPane = new AnchorPane();
        fileChooser = new FileChooserButton(scaleValue, Enums.TAB_NAME.DATA_CONVERSION_TOOL.getValue());
        directoryTxtBox = new DirectoryTextBox(scaleValue, Enums.TAB_NAME.DATA_CONVERSION_TOOL.getValue());
        infoIconButton = new InfoIconButton(scaleValue, Enums.TAB_NAME.DATA_CONVERSION_TOOL.getValue());

        fileChooser.setOnAction(event -> chooseTipDirectory());
        directoryTxtBox.setOnDragDropped(this::droppedIniFile);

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
        uploadCVSButton = uploadCSVAndDbDetailedLogPane.getUploadCVSButton();
    }

    public void initializeChildNodesOfProcessPane(ProcessPaneForDataConvTool processPaneForDataConvTool) {
        dataConversionProgressBar = processPaneForDataConvTool.getDataConversionProgressBar();
        currentActionLabel = processPaneForDataConvTool.getCurrentActionLabel();
        startProcessButton = processPaneForDataConvTool.getStartProcessButton();
        detailedLogButton = processPaneForDataConvTool.getDetailedLogButton();
        startProcessButton.setOnAction(event -> startProcessClicked());
        startProcessButton.disableProperty().bind(isStartProcessButtonDisabled());
        detailedLogButton.setOnAction(event -> detailedLogButtonClicked());
        detailedLogButton.setDisable(true);
    }

    public void chooseTipDirectory() {
        Stage stage = (Stage) fileChooser.getScene().getWindow();
        FileChooser fc = new FileChooser();
        FileChooser.ExtensionFilter extFilter = new FileChooser.ExtensionFilter("INI file", "*.ini");
        fc.getExtensionFilters().add(extFilter);
        File selectedFile = fc.showOpenDialog(stage);
        if (!isNull(selectedFile)) {
            iniFileUpload(selectedFile);
        }
    }

    public void droppedIniFile(DragEvent event) {
        final Dragboard dragboard = event.getDragboard();
        if (dragboard.hasFiles()) {
            File selectedFile = dragboard.getFiles().get(0);
            if (!isNull(selectedFile)) {
                iniFileUpload(selectedFile);
            }
        }
    }

    private void iniFileUpload(File selectedFile) {
        directoryTxtBox.setText(selectedFile.getAbsolutePath());
        boolean success = Utils.saveDirectoryOfIniForDataConvTab(selectedFile.getAbsolutePath());
        if (success) {
            dataConversionChatWindowLog.addLogInBothDataConvChatAndDetailWindow("ini file: " + selectedFile.getName() + " loaded");
            dataConversionChatWindowLog.addLogInBothDataConvChatAndDetailWindow(getHeadersFromIniFile(selectedFile));
        } else {
            dataConversionChatWindowLog.addLogInBothDataConvChatAndDetailWindow("ini file: " + selectedFile.getName() + " loading failed");
        }
    }

    private String getHeadersFromIniFile(File selectedFile) {
        String headerSections = null;
        try {
            Ini iniFile = new Ini(selectedFile);
            Profile.Section dataFileSection = iniFile.get("DataFiles");
            headerSections = "Following tasks identified: ";
            if (dataFileSection != null) {
                headerSections += String.join(", ", dataFileSection.keySet());
            }
        } catch (Exception ex) {
            ex.printStackTrace();
        }
        return headerSections;
    }

    public void startProcessClicked() {
        Stage stage = (Stage) convToolMainAnchorPane.getScene().getWindow();
        Alert alert = new Alert(Alert.AlertType.CONFIRMATION);
        alert.getDialogPane().setMinHeight(Region.USE_PREF_SIZE);
        alert.setHeaderText(null);
        alert.setGraphic(null);
        alert.setContentText(getStartConversionWarningMessage());
        alert.getButtonTypes().setAll(ButtonType.YES, ButtonType.NO);
        alert.initModality(Modality.APPLICATION_MODAL);
        alert.initOwner(stage);
        Optional<ButtonType> result = alert.showAndWait();
        result.ifPresent(res -> {
            if (res.equals(ButtonType.YES)) {
                startProcessingForConversion();
            }
        });
    }

    public void startProcessingForConversion() {
        startProcessButton.disableProperty().unbind();
        startProcessButton.setDisable(true);
        fileChooser.setDisable(true);
        MainWindowController.mainMenuBar.setDisable(true);
        uploadCVSButton.setDisable(true);
        selectedBusinessUnit = (String) buComboBox.getValue();
        dataConversionProgressBar.setProgress(0);
        DataConversionProcessService dataConversionProcessService = new DataConversionProcessService(selectedBusinessUnit, dataConversionProgressBar, this);
        dataConversionProcessService.startProcess();
        startLogThread();
    }

    public void updateDetailsLogScreen(String logText) {
        detailedLogScreenText.append(logText);
    }

    public void processFinished() {
        Platform.runLater(this::conversionProcessFinishedModal);
        startProcessButton.disableProperty().bind(isStartProcessButtonDisabled());
        fileChooser.setDisable(false);
        MainWindowController.mainMenuBar.setDisable(false);
        uploadCVSButton.setDisable(false);
        detailedLogButton.setDisable(false);
        dataConversionChatWindowLog.addLogInBothDataConvChatAndDetailWindow("Complete Conversion");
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

    private BooleanBinding isStartProcessButtonDisabled() {
        return buComboBox.getSelectionModel().selectedItemProperty().isNull()
                .or(directoryTxtBox.textProperty().isEqualTo(Enums.PLACE_HOLDER_TEXT.DATA_CONV_DIRECTORY_PLACE_HOLDER_TEXT.getValue()))
                .or(Bindings.isEmpty(uploadedCSVFilesListView.getItems()));
    }

    private String getStartConversionWarningMessage() {
        return "You are about to begin the Data Conversion process, please ensure you've verified all your needed CSV files are uploaded and your INI file accurate. Once the process begins you cannot cancel it.\n" +
                "\n" +
                "Do you wish to continue?\n";
    }

    private void conversionProcessFinishedModal() {
        Stage stage = (Stage) convToolMainAnchorPane.getScene().getWindow();
        Alert alert = new Alert(Alert.AlertType.INFORMATION);
        alert.setHeaderText(null);
        alert.setGraphic(null);
        alert.setContentText("The Conversion process has finished, please review the logs for details.\n");
        alert.initModality(Modality.APPLICATION_MODAL);
        alert.initOwner(stage);
        alert.show();
    }
}
