package com.tiptech.cleandbtool.services;

import com.tiptech.cleandbtool.dto.ItemMaster;
import com.tiptech.cleandbtool.entities.Settings;
import com.tiptech.cleandbtool.utils.CSVUtils;

import java.util.ArrayList;
import java.util.List;

public class ItemMasterService {

    public List<ItemMaster> loadPartNumbers(String directory) {
        List<ItemMaster> itemMasters =  new ArrayList<>();

        try{
            List<List<String>> results = CSVUtils.CSVRead(directory, Settings.IS_CSV_WITH_HEADER);

            for (List<String> result : results) {
                //Checking all the record has partNumber and businessUnit
                if(result.size() < 2)
                    continue;
                ItemMaster itemMaster = new ItemMaster(result.get(0), result.get(1));
                itemMasters.add(itemMaster);
                if (itemMasters.size() >= 10) {
                    break;
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        
        return itemMasters;
    }
}
