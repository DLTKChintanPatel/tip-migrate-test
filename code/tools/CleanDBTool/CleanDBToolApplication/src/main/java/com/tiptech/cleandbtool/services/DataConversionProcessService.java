package com.tiptech.cleandbtool.services;

import com.tiptech.cleandbtool.dto.AllTableColumnNameResponseDTO;
import com.tiptech.cleandbtool.dto.OriginalAndNewValuesDTO;
import com.tiptech.cleandbtool.dto.TableColumnNameDTO;
import com.tiptech.cleandbtool.entities.Settings;
import com.tiptech.cleandbtool.interfaces.CommonTaskIF;
import com.tiptech.cleandbtool.repositories.DataConversionToolRepository;
import com.tiptech.cleandbtool.utils.CSVUtils;
import com.tiptech.cleandbtool.utils.StringUtils;
import com.tiptech.cleandbtool.utils.SwingWorker;
import com.tiptech.cleandbtool.utils.Utils;
import org.ini4j.Ini;
import org.ini4j.Profile;

import java.io.FileReader;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class DataConversionProcessService {
    CommonTaskIF mainWindowController;
    Map<String, String> uploadedCSVFilesMap;
    String selectedBusinessUnit;
    DataConversionToolRepository dataConversionToolRepository;

    public DataConversionProcessService(String businessUnit) {
        uploadedCSVFilesMap = getCSVFileNameAndAbsolutePathMap();
        selectedBusinessUnit = businessUnit;
        dataConversionToolRepository = new DataConversionToolRepository();
    }

    public Map<String, String> getCSVFileNameAndAbsolutePathMap() {
        Map<String, String> uploadedCSVFilesMap = new HashMap<>();
        List<String> allUploadedCSVFiles = Utils.getDirectoryOfCSVFilesForDataConvTab();
        for (String uploadedCSVFile : allUploadedCSVFiles) {
            String[] parts = uploadedCSVFile.split("=");
            String key = parts[0];
            String absolutePathOfCSVFile = parts[1];
            if (!uploadedCSVFilesMap.containsKey(key)) {
                uploadedCSVFilesMap.put(key, absolutePathOfCSVFile);
            }
        }
        return uploadedCSVFilesMap;
    }

//    public void startProcess(){
//        (new SwingWorker() {
//            @Override
//            protected Object doInBackground() throws Exception {
//                processPartNumbers(this);
//                String res = "Process Finished";
//                return res;
//            }
//
////            @Override
////            protected void process(List chunks) {
////                int i = (int) chunks.get(chunks.size() - 1);
////                Platform.runLater(() -> ringProgressIndicator.setProgress(i + 1));
////            }
//
//            @Override
//            protected void done() {
//                mainWindowController.processFinished();
//            }
//        }).execute();
//    }

    public void initProcessingDataConversion() {
        try {
            Ini iniFile = new Ini(new FileReader(Settings.directoryOfIniForDataConvTab));
            Profile.Section dataFileSection = iniFile.get("DataFiles");
            for (String curHeaderName : dataFileSection.keySet()) {
                String csvFileName = dataFileSection.get(curHeaderName);
                Profile.Section currentHeaderSection = iniFile.get(curHeaderName);
                AllTableColumnNameResponseDTO tableColumnNameDTOList = getTableAndColumnNames(currentHeaderSection);
                List<OriginalAndNewValuesDTO> dataFromCSVFile = getDataCombinationFromCSV(csvFileName);
                processDataConversion(dataFromCSVFile, tableColumnNameDTOList);
            }
        } catch (Exception ex) {
            ex.printStackTrace();
        }
    }

    public AllTableColumnNameResponseDTO getTableAndColumnNames(Profile.Section currentHeaderSection) {
        AllTableColumnNameResponseDTO response = new AllTableColumnNameResponseDTO();
        List<TableColumnNameDTO> tableColumnNameDTOList = new ArrayList<>();
        for(String tableName : currentHeaderSection.keySet()) {
            boolean isBaseTable = false;
            TableColumnNameDTO tableColumnNameDTO = new TableColumnNameDTO();
            String valueOfTableNameRow = currentHeaderSection.get(tableName);
            String[] parts = valueOfTableNameRow.split(";");
            if (parts.length > 1) {
                isBaseTable = true;
                valueOfTableNameRow = parts[0];
                response.setBaseTableName(tableName);
            }
            List<String> columnNames = Arrays.asList(valueOfTableNameRow.split(","));
            if (isBaseTable) {
                response.setBaseTableColumns(columnNames);
            }
            tableColumnNameDTO.setTableName(tableName);
            tableColumnNameDTO.setColumnNames(columnNames);
            tableColumnNameDTOList.add(tableColumnNameDTO);
        }
        response.setTableColumnNameDTOList(tableColumnNameDTOList);
        return response;
    }

    public List<OriginalAndNewValuesDTO> getDataCombinationFromCSV(String csvFileName) {
        List<OriginalAndNewValuesDTO> response = new ArrayList<>();
        String absolutePathOfCSVFile = uploadedCSVFilesMap.get(csvFileName);
        if (!StringUtils.isNullorEmpty(absolutePathOfCSVFile)) {
            List<List<String>> dataCombinationFromCSV = CSVUtils.CSVRead(absolutePathOfCSVFile, false);
            for (List<String> rowDataOfCSV : dataCombinationFromCSV) {
                OriginalAndNewValuesDTO originalAndNewValuesDTO = new OriginalAndNewValuesDTO();
                List<String> originalValues = new ArrayList<>();
                List<String> newValues = new ArrayList<>();
                for (int idx = 0; idx < rowDataOfCSV.size(); idx++) {
                    if ((idx & 1) == 0) {
                        originalValues.add(rowDataOfCSV.get(idx));
                    } else {
                        newValues.add(rowDataOfCSV.get(idx));
                    }
                }
                originalAndNewValuesDTO.setOriginalValues(originalValues);
                originalAndNewValuesDTO.setNewValues(newValues);
                response.add(originalAndNewValuesDTO);
            }
        }
        return response;
    }

    public void processDataConversion(List<OriginalAndNewValuesDTO> dataFromCSVFile, AllTableColumnNameResponseDTO allTableColumnNameResponseDTO) {
        int numberOfColumnsForConversion = allTableColumnNameResponseDTO.getTableColumnNameDTOList().get(0).getColumnNames().size();
        String baseTableName = allTableColumnNameResponseDTO.getBaseTableName();
        List<String> baseTableColumns = allTableColumnNameResponseDTO.getBaseTableColumns();
        for (OriginalAndNewValuesDTO originalAndNewValues : dataFromCSVFile) {
            List<String> originalValuesOnly = originalAndNewValues.getOriginalValues();
            List<String> newValuesOnly = originalAndNewValues.getNewValues();
            boolean isValidDataForConversion = originalValuesOnly.size() == newValuesOnly.size()
                    && originalValuesOnly.size() == numberOfColumnsForConversion;
            boolean isBaseTableContainsOrigDataForConversion = isValidDataForConversion
                    && isOrigDataExistsInBaseTable(baseTableName, baseTableColumns, originalValuesOnly);
            if (isBaseTableContainsOrigDataForConversion) {
                dataConversionToolRepository.processDataConversion(allTableColumnNameResponseDTO.getTableColumnNameDTOList(),
                        originalValuesOnly, newValuesOnly, selectedBusinessUnit);
            }
        }
    }

    public boolean isOrigDataExistsInBaseTable(String tableName, List<String> columnNames, List<String> originalValuesOnly) {
        boolean dataExist = false;
        try {
            int rowCount = dataConversionToolRepository.getRowCountFromTable(tableName, columnNames, originalValuesOnly, selectedBusinessUnit);
            if (rowCount > 0) {
                dataExist = true;
            }
        } catch (Exception ex) {
            ex.printStackTrace();
        }
        return dataExist;
    }
}
