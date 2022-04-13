package com.tiptech.cleandbtool.views.uielements.dataconvtool;

import javafx.scene.control.ComboBox;

public class BUComboBox extends ComboBox {
    public BUComboBox(double scaleValue) {
        this.setPrefWidth(150.0*scaleValue);
        this.setLayoutX(640.0*scaleValue);
        this.setLayoutY(1.0*scaleValue);
    }
}
