package com.tiptech.cleandbtool.views.uielements;

import javafx.scene.control.Label;
import javafx.scene.control.Menu;

public class AboutMenu extends Menu {
    public AboutMenu() {
        this.setMnemonicParsing(false);
        this.setGraphic(new AboutMenuLabel("About"));
    }
}
