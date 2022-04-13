package com.tiptech.cleandbtool.views.uielements;


import com.tiptech.cleandbtool.entities.enums.Enums;
import javafx.geometry.Pos;
import javafx.scene.control.TextField;
import javafx.scene.layout.AnchorPane;

public class CurrentActionTextField extends TextField {
    public CurrentActionTextField(double prefWidth, double prefHeight, double scaleValue) {
        this.setEditable(false);
        this.setAlignment(Pos.CENTER);
        this.setPrefSize(prefWidth * scaleValue, prefHeight * scaleValue);
        AnchorPane.setBottomAnchor(this, 90.0*scaleValue);
        AnchorPane.setRightAnchor(this, 40.0*scaleValue);
        AnchorPane.setLeftAnchor(this, 40.0*scaleValue);
    }

    public CurrentActionTextField(double prefWidth, double prefHeight, double scaleValue, String tabName) {
        this.setEditable(false);
        this.setAlignment(Pos.CENTER);
        this.setPrefSize(prefWidth * scaleValue, prefHeight * scaleValue);
        if (tabName.equals(Enums.TAB_NAME.PART_NUMBER_CLEANUP.getValue())) {
            setAnchorProperties(90.0, 183.0, 183.0, scaleValue);
        } else if (tabName.equals(Enums.TAB_NAME.DATA_CONVERSION_TOOL.getValue())) {
            setAnchorProperties(2.0, 183.0, 183.0, scaleValue);
        }
    }

    private void setAnchorProperties(double bottom, double right, double left, double scaleValue) {
        AnchorPane.setBottomAnchor(this, bottom*scaleValue);
        AnchorPane.setRightAnchor(this, right*scaleValue);
        AnchorPane.setLeftAnchor(this, left*scaleValue);
    }
}
