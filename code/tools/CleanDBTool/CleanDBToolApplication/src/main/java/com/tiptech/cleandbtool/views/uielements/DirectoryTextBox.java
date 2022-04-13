package com.tiptech.cleandbtool.views.uielements;

import com.tiptech.cleandbtool.entities.enums.Enums;
import com.tiptech.cleandbtool.utils.Utils;
import javafx.event.ActionEvent;
import javafx.event.EventHandler;
import javafx.geometry.Pos;
import javafx.scene.control.TextField;
import javafx.scene.input.DragEvent;
import javafx.scene.input.TransferMode;
import javafx.scene.layout.AnchorPane;

import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

public class DirectoryTextBox extends TextField {
    public DirectoryTextBox(double scaleValue, String tabName) {
        this.setAlignment(Pos.CENTER);
        this.setEditable(false);
        this.setPrefSize(655.0*scaleValue, 40.0*scaleValue);
        AnchorPane.setTopAnchor(this, 12.0*scaleValue);
        AnchorPane.setRightAnchor(this, 50.0*scaleValue);
        AnchorPane.setLeftAnchor(this, 195.0*scaleValue);
        this.setOnDragOver(event -> {
           boolean isValidFiles = tabName.equals(Enums.TAB_NAME.PART_NUMBER_CLEANUP.getValue())
                   || validateFiles(event);
            if (event.getDragboard().hasFiles() && isValidFiles) {
                event.acceptTransferModes(TransferMode.MOVE);
            }
        });
    }

    private boolean validateFiles(DragEvent event) {
        List<String> validExtensions = Arrays.asList("ini");
        return validExtensions.containsAll( event.getDragboard().getFiles().stream()
                        .map(file -> Utils.getExtensionOfFile(file.getName()))
                        .collect(Collectors.toList())
        );
    }
}
