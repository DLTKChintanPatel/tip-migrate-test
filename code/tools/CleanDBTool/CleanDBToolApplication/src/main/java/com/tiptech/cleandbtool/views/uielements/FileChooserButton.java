package com.tiptech.cleandbtool.views.uielements;

import com.tiptech.cleandbtool.entities.enums.Enums;
import javafx.geometry.Pos;
import javafx.scene.control.Button;
import javafx.scene.layout.AnchorPane;
import javafx.scene.text.TextAlignment;

public class FileChooserButton extends Button {

    public FileChooserButton(double scaleValue, String tabName) {
        if (tabName.equals(Enums.TAB_NAME.DATA_CONVERSION_TOOL.getValue())) {
            this.setText("Select an INI File");
        } else if (tabName.equals(Enums.TAB_NAME.PART_NUMBER_CLEANUP.getValue())) {
            this.setText("Select a File");
        }
        this.setAlignment(Pos.CENTER);
        this.setPrefSize(140.0 * scaleValue, 40 * scaleValue);
        this.setTextAlignment(TextAlignment.CENTER);
        this.setStyle("-fx-background-color: #0288D1;-fx-text-fill: WHITE;-fx-font-weight: bold;");
        AnchorPane.setTopAnchor(this, 12.0*scaleValue);
        AnchorPane.setLeftAnchor(this, 50.0*scaleValue);
        AnchorPane.setRightAnchor(this, 710.0*scaleValue);
    }
}
