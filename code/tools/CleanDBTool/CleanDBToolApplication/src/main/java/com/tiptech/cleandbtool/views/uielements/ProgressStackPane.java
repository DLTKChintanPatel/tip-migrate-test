package com.tiptech.cleandbtool.views.uielements;

import com.tiptech.cleandbtool.entities.enums.Enums;
import javafx.scene.layout.AnchorPane;
import javafx.scene.layout.StackPane;

public class ProgressStackPane extends StackPane {
    public ProgressStackPane(double prefWidth, double prefHeight, double scaleValue) {
        this.setPrefSize(prefWidth * scaleValue, prefHeight * scaleValue);
        AnchorPane.setTopAnchor(this, 90.0*scaleValue);
        AnchorPane.setRightAnchor(this, 183.0*scaleValue);
        AnchorPane.setLeftAnchor(this, 183.0*scaleValue);
    }

    public ProgressStackPane(double prefWidth, double prefHeight, double scaleValue, String tabName) {
        this.setPrefSize(prefWidth * scaleValue, prefHeight * scaleValue);
        if (tabName.equals(Enums.TAB_NAME.PART_NUMBER_CLEANUP.getValue())) {
            setAnchorProperties(90.0, 183.0, 183.0, scaleValue);
        } else if (tabName.equals(Enums.TAB_NAME.DATA_CONVERSION_TOOL.getValue())) {
            setAnchorProperties(2.0, 183.0, 183.0, scaleValue);
        }
    }

    private void setAnchorProperties(double top, double right, double left, double scaleValue) {
        AnchorPane.setTopAnchor(this, top*scaleValue);
        AnchorPane.setRightAnchor(this, right*scaleValue);
        AnchorPane.setLeftAnchor(this, left*scaleValue);
    }
}
