package com.tiptech.cleandbtool.controllers;

import com.tiptech.cleandbtool.dto.ItemMaster;
import com.tiptech.cleandbtool.services.ItemMasterService;
import com.tiptech.cleandbtool.utils.Utils;
import javafx.scene.control.Button;
import javafx.scene.control.Label;
import javafx.scene.control.TextField;
import javafx.stage.FileChooser;
import javafx.stage.Stage;

import java.io.File;
import java.util.List;

import static java.util.Objects.isNull;

public class FileChooserController {

    public FileChooserController() {
    }

    public void chooseTipDirectory(Stage stage) {
//        Stage stage = (Stage) fileChooser.getScene().getWindow();
        FileChooser fc = new FileChooser();
        File selectedFile = fc.showOpenDialog(stage);
        if (!isNull(selectedFile)) {
//            startProcessButton.setDisable(false);
//            detailedLogButton.setDisable(false);
//            direcotryTxtBox.setText(selectedFile.getAbsolutePath());
//            Utils.saveDirectory(selectedFile.getAbsolutePath());
            ItemMasterService itemMasterService = new ItemMasterService();
            List<ItemMaster> itemMasters = itemMasterService.loadPartNumbers(selectedFile.getAbsolutePath());
//            totalPartNumber = itemMasters.size();
//            totalPartNumberLabel.setText("Total Part Number: " + totalPartNumber);
//            totalPartNumberLabel.setVisible(true);
        }
    }
}
