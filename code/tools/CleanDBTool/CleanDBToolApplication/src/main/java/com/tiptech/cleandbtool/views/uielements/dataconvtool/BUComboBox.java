package com.tiptech.cleandbtool.views.uielements.dataconvtool;

import com.tiptech.cleandbtool.repositories.DataConversionToolRepository;
import javafx.scene.control.ComboBox;

import java.util.ArrayList;
import java.util.List;

public class BUComboBox extends ComboBox {
    public BUComboBox(double scaleValue) {
        this.setPrefWidth(150.0*scaleValue);
        this.setLayoutX(640.0*scaleValue);
        this.setLayoutY(scaleValue);
        this.getItems().addAll(getBusinessUnitList());
    }
    public List<String> getBusinessUnitList() {
        DataConversionToolRepository dataConversionToolRepository = new DataConversionToolRepository();
        try {
            return dataConversionToolRepository.getBusinessUnitList();
        } catch (Exception ex) {
            System.out.println(ex);
        }
        return new ArrayList<>();
    }
}
