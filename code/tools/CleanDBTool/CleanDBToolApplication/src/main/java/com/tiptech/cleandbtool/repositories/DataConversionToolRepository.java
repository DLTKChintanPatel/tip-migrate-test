package com.tiptech.cleandbtool.repositories;

import com.tiptech.cleandbtool.dto.ConnectionSettings;
import com.tiptech.cleandbtool.entities.Settings;
import com.tiptech.cleandbtool.utils.Log;

import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

public class DataConversionToolRepository {

    private DatabaseConnectionRepository databaseConnection;
    private ConnectionSettings connectionSettings;

    public DataConversionToolRepository() {
        databaseConnection = new DatabaseConnectionRepository();
        this.connectionSettings = databaseConnection.generateConnection();
    }

    public List<String> getBusinessUnitList() throws Exception {
        List<String> businessUnitList = new ArrayList<>();
        Connection connection = databaseConnection.makeConnection(connectionSettings);
        String sqlQuery = "select gbu.BUSINESS_UNIT from G_BUSINESS_UNIT gbu \n" +
                "left join G_BUSINESS_UNIT gbu2 on gbu.BUSINESS_UNIT = gbu2.BUSINESS_UNIT \n" +
                "and gbu.BUSINESS_UNIT_REV < gbu2.BUSINESS_UNIT_REV \n" +
                "where gbu2.BUSINESS_UNIT_REV is null \n";

        try {
            Statement statement = connection.createStatement();
            statement.execute(sqlQuery);
            ResultSet rs = statement.executeQuery(sqlQuery);
            while (rs.next()) {
                String businessUnit = rs.getString("BUSINESS_UNIT");
                businessUnitList.add(businessUnit);
            }
            connection.close();
        } catch (SQLException e) {
            e.printStackTrace();
            Log.appendLog(e.getMessage(), e);
            connection.close();
        }
        return businessUnitList;
    }
}
