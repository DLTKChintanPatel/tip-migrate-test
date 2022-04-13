package com.tiptech.cleandbtool.controllers;

import com.tiptech.cleandbtool.dto.ItemMaster;
import com.tiptech.cleandbtool.entities.Settings;
import com.tiptech.cleandbtool.entities.enums.Enums;
import com.tiptech.cleandbtool.services.ItemMasterService;
import com.tiptech.cleandbtool.utils.Utils;
import com.tiptech.cleandbtool.views.uielements.DirectoryTextBox;
import com.tiptech.cleandbtool.views.uielements.FileChooserButton;
import com.tiptech.cleandbtool.views.uielements.InfoIconButton;
import com.tiptech.cleandbtool.views.uielements.dataconvtool.ProcessPaneForDataConvTool;
import com.tiptech.cleandbtool.views.uielements.dataconvtool.UploadCVSAndDbDetailedLogPane;
import javafx.scene.control.Button;
import javafx.scene.control.TextField;
import javafx.scene.layout.AnchorPane;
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

    public AnchorPane getDataConversionToolView() {
        double scaleValue = Settings.SCALE_VALUE;
        convToolMainAnchorPane = new AnchorPane();
        fileChooser = new FileChooserButton(scaleValue, Enums.TAB_NAME.DATA_CONVERSION_TOOL.getValue());
        fileChooser.setOnAction(event -> chooseTipDirectory());
        directoryTxtBox = new DirectoryTextBox(scaleValue, Enums.TAB_NAME.DATA_CONVERSION_TOOL.getValue());
        infoIconButton = new InfoIconButton(scaleValue, Enums.TAB_NAME.DATA_CONVERSION_TOOL.getValue());

        UploadCVSAndDbDetailedLogPane uploadCVSAndDbDetailedLogPane = new UploadCVSAndDbDetailedLogPane(scaleValue);
        ProcessPaneForDataConvTool processPaneForDataConvTool = new ProcessPaneForDataConvTool(scaleValue);

        convToolMainAnchorPane.getChildren().addAll(fileChooser, directoryTxtBox, infoIconButton,
                uploadCVSAndDbDetailedLogPane, processPaneForDataConvTool);
        return convToolMainAnchorPane;
    }

    public void chooseTipDirectory() {
        Stage stage = (Stage) fileChooser.getScene().getWindow();
        FileChooser fc = new FileChooser();
        File selectedFile = fc.showOpenDialog(stage);
        if (!isNull(selectedFile)) {
            directoryTxtBox.setText(selectedFile.getAbsolutePath());
            Utils.saveDirectory(selectedFile.getAbsolutePath());
        }
    }

}
