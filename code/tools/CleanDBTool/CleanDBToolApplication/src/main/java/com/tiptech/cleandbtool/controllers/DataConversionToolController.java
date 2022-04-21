package com.tiptech.cleandbtool.controllers;

import com.tiptech.cleandbtool.entities.Settings;
import com.tiptech.cleandbtool.entities.enums.Enums;
import com.tiptech.cleandbtool.repositories.DataConversionToolRepository;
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
import javafx.scene.control.Button;
import javafx.scene.control.ListView;
import javafx.scene.control.TextArea;
import javafx.scene.control.TextField;
import javafx.scene.layout.AnchorPane;
import javafx.scene.layout.HBox;
import javafx.stage.FileChooser;
import javafx.stage.Stage;

import java.io.File;
import java.util.List;

import static java.util.Objects.isNull;

public class DataConversionToolController {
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

    final double scaleValue = Settings.SCALE_VALUE;
    String selectedBusinessUnit;

    public AnchorPane initialize() {
        convToolMainAnchorPane = getDataConversionToolView();
        dataConversionToolRepository = new DataConversionToolRepository();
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
//        detailedLogButton.setOnAction(event -> detailedLogButtonClicked());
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
        new DataConversionProcessService(selectedBusinessUnit).initProcessingDataConversion();
    }
}
