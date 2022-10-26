// LINT_TAG B8883F7A86D50D5446CBC3FBD2D33A7E147EF5A1E514309F337C75AF1279F630
package com.tiptech.cleandbtool.services;

import com.tiptech.cleandbtool.controllers.DataConversionToolController;
import com.tiptech.cleandbtool.dto.AllTableColumnNameResponseDTO;
import com.tiptech.cleandbtool.dto.OriginalAndNewValuesDTO;
import com.tiptech.cleandbtool.dto.TableColumnNameDTO;
import com.tiptech.cleandbtool.entities.Settings;
import com.tiptech.cleandbtool.repositories.DataConversionToolRepository;
import com.tiptech.cleandbtool.utils.CSVUtils;
import com.tiptech.cleandbtool.utils.StringUtils;
import com.tiptech.cleandbtool.utils.SwingWorker;
import com.tiptech.cleandbtool.views.uielements.dataconvtool.DataConversionChatWindowLog;
import com.tiptech.cleandbtool.views.uielements.dataconvtool.DataConversionProgressBar;
import javafx.application.Platform;
import org.ini4j.Ini;
import org.ini4j.Profile;

import java.io.FileReader;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class DataConversionProcessService {
    DataConversionToolController dataConversionToolController;
    Map<String, String> uploadedCSVFilesMap;
    String selectedBusinessUnit;
    DataConversionToolRepository dataConversionToolRepository;
    DataConversionProgressBar dataConversionProgressBar;
    Map<String, List<OriginalAndNewValuesDTO>> csvFileWithCorrespondingDataMap;
    int numberOfCompletedCSVDataRow = 0;
    DataConversionChatWindowLog dataConversionChatWindowLog;
    private List<String> failedLogsToAppendEndOfLogFile;


    public DataConversionProcessService(String businessUnit,
                                        DataConversionProgressBar dataConversionProgressBar,
                                        DataConversionToolController dataConversionToolController) {
        selectedBusinessUnit = businessUnit;
        this.dataConversionProgressBar = dataConversionProgressBar;
        this.dataConversionToolController = dataConversionToolController;
        uploadedCSVFilesMap = getCSVFileNameAndAbsolutePathMap();
        dataConversionToolRepository = new DataConversionToolRepository();
        dataConversionChatWindowLog = DataConversionChatWindowLog.getInstance();
        this.failedLogsToAppendEndOfLogFile = new ArrayList<>();
    }

    public Map<String, String> getCSVFileNameAndAbsolutePathMap() {
        Map<String, String> uploadedCSVFilesMap = new HashMap<>();
        List<String> allUploadedCSVFiles = Settings.directoryOfCSVFilesForDataConvTab;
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

    public void startProcess() {
        (new SwingWorker() {
            @Override
            protected Object doInBackground() throws Exception {
                initProcessingDataConversion(this);
                String res = "Process Finished";
                return res;
            }

            @Override
            protected void process(List chunks) {
                double i = (double) chunks.get(chunks.size() - 1);
                Platform.runLater(() -> dataConversionProgressBar.setProgress(i));
            }

            @Override
            protected void done() {
                dataConversionToolController.processFinished(failedLogsToAppendEndOfLogFile);
            }
        }).execute();
    }

    public void initProcessingDataConversion(SwingWorker swingWorker) {
        try {
            Ini iniFile = new Ini(new FileReader(Settings.directoryOfIniForDataConvTab));
            Profile.Section dataFileSection = iniFile.get("DataFiles");
            int totalNumberOfDataInAllCSVFiles = getTotalCSVDataCountAndPrepareMapOfCSVFileWithCorrespondingData(dataFileSection);
            dataConversionChatWindowLog.addLogInBothDataConvChatAndDetailWindow("Start Conversion");
            for (String curHeaderName : dataFileSection.keySet()) {
                String csvFileName = dataFileSection.get(curHeaderName);
                Profile.Section currentHeaderSection = iniFile.get(curHeaderName);
                AllTableColumnNameResponseDTO tableColumnNameDTOList = getTableAndColumnNames(currentHeaderSection);
                List<OriginalAndNewValuesDTO> dataFromCSVFile = csvFileWithCorrespondingDataMap.get(csvFileName);
                dataConversionChatWindowLog.addLogInBothDataConvChatAndDetailWindow("Begin " + curHeaderName + " Conversion\n");
                processDataConversion(dataFromCSVFile, tableColumnNameDTOList, totalNumberOfDataInAllCSVFiles, swingWorker);
                dataConversionChatWindowLog.addLogInBothDataConvChatAndDetailWindow("Complete " + curHeaderName + " Conversion\n");
            }
        } catch (Exception ex) {
            ex.printStackTrace();
        }
    }

    private int getTotalCSVDataCountAndPrepareMapOfCSVFileWithCorrespondingData(Profile.Section dataFileSection) {
        int totalNumberOfDataInAllCSVFiles = 0;
        csvFileWithCorrespondingDataMap = new HashMap<>();
        for (String curHeaderName : dataFileSection.keySet()) {
            String csvFileName = dataFileSection.get(curHeaderName);
            List<OriginalAndNewValuesDTO> dataFromCSVFile = getDataCombinationFromCSV(csvFileName);
            if (!csvFileWithCorrespondingDataMap.containsKey(csvFileName)) {
                csvFileWithCorrespondingDataMap.put(csvFileName, dataFromCSVFile);
            }
            totalNumberOfDataInAllCSVFiles += dataFromCSVFile.size();
        }
        return totalNumberOfDataInAllCSVFiles;
    }

    public AllTableColumnNameResponseDTO getTableAndColumnNames(Profile.Section currentHeaderSection) {
        AllTableColumnNameResponseDTO response = new AllTableColumnNameResponseDTO();
        List<TableColumnNameDTO> tableColumnNameDTOList = new ArrayList<>();
        boolean isFirstTable = true;
        for(String tableName : currentHeaderSection.keySet()) {
            boolean isBaseTable = false;
            TableColumnNameDTO tableColumnNameDTO = new TableColumnNameDTO();
            String valueOfTableNameRow = currentHeaderSection.get(tableName);
            String[] parts = valueOfTableNameRow.split(";");
            if (parts.length > 1) {
                isBaseTable = true;
                valueOfTableNameRow = parts[0];
                if (isFirstTable) {
                    response.setBaseTableName(tableName);
                }
            }
            List<String> columnNames = Arrays.asList(valueOfTableNameRow.split(","));
            if (isBaseTable && isFirstTable) {
                response.setBaseTableColumns(columnNames);
            }
            tableColumnNameDTO.setTableName(tableName);
            tableColumnNameDTO.setColumnNames(columnNames);
            tableColumnNameDTOList.add(tableColumnNameDTO);
            isFirstTable = false;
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

    public void processDataConversion(List<OriginalAndNewValuesDTO> dataFromCSVFile,
                                      AllTableColumnNameResponseDTO allTableColumnNameResponseDTO,
                                      int totalNumberOfDataInAllCSVFiles,
                                      SwingWorker swingWorker) {
        int numberOfColumnsForConversion = getNumberOfColumnsForConversion(allTableColumnNameResponseDTO);
        String baseTableName = allTableColumnNameResponseDTO.getBaseTableName();
        List<String> baseTableColumns = allTableColumnNameResponseDTO.getBaseTableColumns();
        for (OriginalAndNewValuesDTO originalAndNewValues : dataFromCSVFile) {
            List<String> originalValuesOnly = originalAndNewValues.getOriginalValues();
            List<String> newValuesOnly = originalAndNewValues.getNewValues();
            boolean isValidDataForConversion = checkIfColumnsNumberAndProvidedValuesMatch(originalValuesOnly.size(), newValuesOnly.size(), numberOfColumnsForConversion);
            boolean isBaseTableContainedOrigDataForConversion = isOrigDataExistsInBaseTable(baseTableName, baseTableColumns, originalValuesOnly);
            if (isValidDataForConversion && isBaseTableContainedOrigDataForConversion) {
                dataConversionToolRepository.processDataConversion(allTableColumnNameResponseDTO.getTableColumnNameDTOList(),
                        originalValuesOnly, newValuesOnly, selectedBusinessUnit, failedLogsToAppendEndOfLogFile);
            }
            numberOfCompletedCSVDataRow = numberOfCompletedCSVDataRow + 1;
            swingWorker.publish((numberOfCompletedCSVDataRow/(totalNumberOfDataInAllCSVFiles*1.0)));
        }
    }

    public boolean isOrigDataExistsInBaseTable(String tableName, List<String> columnNames, List<String> originalValuesOnly) {
        boolean dataExist = false;
        try {
            if (tableName != null) {
                int rowCount = dataConversionToolRepository.getRowCountFromTable(tableName, columnNames, originalValuesOnly, selectedBusinessUnit);
                if (rowCount > 0) {
                    dataExist = true;
                } else {
                    String log = "Skipping ";
                    log += String.join(", ", originalValuesOnly);
                    log += " due to missing combination in base table " + tableName;
                    dataConversionChatWindowLog.addLogInBothDataConvChatAndDetailWindow(log + "\n");
                }
            } else {
                // we attempt to data convert with no validations if base table don't exist
                dataExist = true;
                dataConversionChatWindowLog.addLogInBothDataConvChatAndDetailWindow("Keyword 'Main' not found and validations not enabled");
            }
        } catch (Exception ex) {
            ex.printStackTrace();
        }
        return dataExist;
    }

    private int getNumberOfColumnsForConversion(AllTableColumnNameResponseDTO allTableColumnNameResponseDTO) {
        int numberOfColumnsForConversion = 0;
        if (!allTableColumnNameResponseDTO.getTableColumnNameDTOList().isEmpty()) {
            List<String> columnsName = allTableColumnNameResponseDTO.getTableColumnNameDTOList().get(0).getColumnNames();
            if (columnsName != null) {
                numberOfColumnsForConversion = columnsName.size();
            }
        }
        return numberOfColumnsForConversion;
    }

    private boolean checkIfColumnsNumberAndProvidedValuesMatch(int numberOfOrigValues, int numberOfNewValues, int numberOfColumnsForConversion) {
        boolean isValid = numberOfOrigValues == numberOfNewValues && numberOfOrigValues == numberOfColumnsForConversion;
        if (!isValid) {
            dataConversionChatWindowLog.addLogInBothDataConvChatAndDetailWindow("Failed: Provided conversion data and columns number do not match");
        }
        return isValid;
    }
}
