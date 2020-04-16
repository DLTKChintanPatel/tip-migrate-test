package com.tiptech.cleandbtool.services;

import com.tiptech.cleandbtool.dto.ItemMaster;
import com.tiptech.cleandbtool.entities.enums.Settings;
import com.tiptech.cleandbtool.utils.CSVUtils;

import java.util.ArrayList;
import java.util.List;

public class ItemMasterService {

    public List<ItemMaster> loadPartNumbers(String directory) {
        List<ItemMaster> itemMasters =  new ArrayList<>();

        try{
            List<List<String>> results = CSVUtils.CSVRead(directory, Settings.isCSVWithHeader);

            for (List<String> result : results) {
                //Checking all the record has partNumber and businessUnit
                if(result.size() < 2)
                    continue;
                ItemMaster itemMaster = new ItemMaster(result.get(0), result.get(1));
                itemMasters.add(itemMaster);
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        
        return itemMasters;
    }
}
