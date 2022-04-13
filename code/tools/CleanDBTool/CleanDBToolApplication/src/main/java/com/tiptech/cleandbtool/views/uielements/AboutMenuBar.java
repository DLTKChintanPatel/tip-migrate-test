package com.tiptech.cleandbtool.views.uielements;

import javafx.scene.control.Label;
import javafx.scene.control.Menu;
import javafx.scene.control.MenuBar;
import javafx.scene.layout.AnchorPane;

public class AboutMenuBar extends MenuBar {
    public AboutMenuBar(double scaleValue) {
        this.setPrefSize(90.0*scaleValue, 30.0*scaleValue);
        AnchorPane.setLeftAnchor(this, 810.0*scaleValue);
        this.getMenus().add(new AboutMenu());
    }
}
