package com.tiptech.cleandbtool.views.uielements;

import com.tiptech.cleandbtool.controllers.AboutWindowController;
import javafx.scene.control.Label;

public class AboutMenuLabel extends Label {
    private AboutWindowController aboutWindowController;
    public AboutMenuLabel(String label) {
        super(label);
        this.setOnMouseClicked(mouseEvent -> aboutMenuClicked());
    }

    public void aboutMenuClicked() {
        if (aboutWindowController == null) {
            aboutWindowController = new AboutWindowController();
        }
        aboutWindowController.start();
    }
}
