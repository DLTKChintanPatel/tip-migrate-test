package com.tiptech.cleandbtool.services;

import com.tiptech.cleandbtool.dto.ItemMaster;
import com.tiptech.cleandbtool.utils.CSVUtils;

import java.util.ArrayList;
import java.util.List;

public class ItemMasterService {

    public List<ItemMaster> loadPartNumbers(String directory) {
        List<ItemMaster> itemMasters =  new ArrayList<>();

        try{
            List<List<String>> results = CSVUtils.CSVRead(directory, true);

            for (List<String> result : results) {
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
