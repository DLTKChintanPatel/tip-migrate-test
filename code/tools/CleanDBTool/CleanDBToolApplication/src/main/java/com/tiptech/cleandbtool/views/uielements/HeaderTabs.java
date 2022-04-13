package com.tiptech.cleandbtool.views.uielements;

import com.tiptech.cleandbtool.controllers.DataConversionToolController;
import com.tiptech.cleandbtool.controllers.PartNumberCleanupController;
import javafx.scene.control.Tab;
import javafx.scene.layout.AnchorPane;

import java.util.ArrayList;
import java.util.List;

public class HeaderTabs {
    public static List<Tab> getHeaderTabs() {
        List<Tab> tabs = new ArrayList<>();
        Tab tab1 = new Tab("Data Conversion Tool", new DataConversionToolController().
                getDataConversionToolView());
        Tab tab2 = new Tab("Part Number Cleanup", new PartNumberCleanupController()
                .initialize());
        tabs.add(tab1);
        tabs.add(tab2);
        return tabs;
    }
}
