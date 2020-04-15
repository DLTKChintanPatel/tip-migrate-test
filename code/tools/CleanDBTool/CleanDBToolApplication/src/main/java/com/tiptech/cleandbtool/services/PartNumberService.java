package com.tiptech.cleandbtool.services;

import com.tiptech.cleandbtool.utils.CSVUtils;

import java.util.List;

public class PartNumberService {

    public List<String> loadPartNumbers(String directory) {
        return CSVUtils.CSVRead(directory, true);
    }
}
