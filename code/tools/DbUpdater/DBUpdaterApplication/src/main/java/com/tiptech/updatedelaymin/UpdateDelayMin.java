package com.tiptech.updatedelaymin;

import com.tiptech.dbupdaterapplication.ConnectionSettings;
import com.tiptech.dbupdaterapplication.Log;
import com.tiptech.dbupdaterapplication.MainMenu;
import com.tiptech.tipqadatamodel.domain.*;
import com.tiptech.tipqadatamodel.dto.TimeZoneInfo;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.util.GetSessionFactoryForConfiguration;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.*;
import org.hibernate.query.NativeQuery;
import org.springframework.transaction.annotation.Transactional;

import java.sql.Timestamp;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZoneOffset;
import java.time.ZonedDateTime;
import java.util.*;
import java.util.stream.Collectors;


public class UpdateDelayMin {

    private SessionFactory sessionFactory;
    private Session session;

    private String dbType;

    private static enum GAgeHoursEnum {
        H1(0), //12:00 AM
        H2(1), //01:00 AM
        H3(2), //02:00 AM
        H4(3),
        H5(4),
        H6(5),
        H7(6),
        H8(7),
        H9(8),
        H10(9),
        H11(10),
        H12(11),
        H13(12),
        H14(13),
        H15(14),
        H16(15),
        H17(16),
        H18(17),
        H19(18),
        H20(19),
        H21(20),
        H22(21),
        H23(22),
        H24(23);

        private final int hourOfTheDayIndicator;

        private GAgeHoursEnum(int hourOfTheDayIndicator) {
            this.hourOfTheDayIndicator = hourOfTheDayIndicator;
        }

        public int getHourOfTheDayIndicator() {
            return hourOfTheDayIndicator;
        }
    }
    public static Date truncate(Date date) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(date);
        cal.set(11, 0);
        cal.set(12, 0);
        cal.set(13, 0);
        cal.set(14, 0);
        Date result = cal.getTime();
        return result;
    }


    public int getWorkingTimeBetweenTheDates(Date startDate, Date endDate, String businessUnit, String dbType, List<GBusinessUnitExt> gBusinessUnitExtList) {
        if(startDate == null || endDate == null || (endDate.compareTo(startDate) < 0)) {
//            throw new IllegalArgumentException("Date parameters are incorrect");
            return 0;
        }

        //get the time zone for the business unit
        String buTimeZone = "";
        List<GBusinessUnitExt> businessUnitExts = gBusinessUnitExtList.stream().filter(b -> b.getBusinessUnit().equals(businessUnit)).collect(Collectors.toList());
        if (businessUnitExts.size() > 0) {
            buTimeZone = businessUnitExts.get(0).getTimeZoneId();
        }

        if (buTimeZone == null || buTimeZone.isEmpty()) {
            buTimeZone = getDatabaseServerTimeZoneId(session, dbType);
        }

        //if we have a timezone, convert the date from UTC to the desired timezone
        if (buTimeZone != null && !buTimeZone.isEmpty()) {
            startDate = convertTimeZone(startDate, "UTC", buTimeZone);
            endDate = convertTimeZone(endDate, "UTC", buTimeZone);
        }

        Date startDateWithoutTime = truncate(startDate);
        Date endDateWithoutTime = truncate(endDate);
        int workingTimeInMins = 0;

        /**
         * STEP 1: Determine the sum of working hours between the start and end dates [exclusive sum]
         */
        Calendar cal = Calendar.getInstance();
        cal.setTime(startDateWithoutTime);
        cal.add(Calendar.DATE, 1);
        if ((cal.getTime().compareTo(endDateWithoutTime)) < 0) {
            workingTimeInMins = checkWorkDayAndGetGAgeHoursForDate(cal.getTime(), endDateWithoutTime, businessUnit, dbType) * 60;
        }

        /**
         * STEP 2 : Determine the sum of working hours on the start date
         */
        cal.setTime(startDate);
        int startedHr = cal.get(Calendar.HOUR_OF_DAY);
        int startedMin = cal.get(Calendar.MINUTE);

        /**
         * If the start time minute value is > 0, increment the hour. We will
         * account for the worked minutes in step : 3
         */
        if (startedMin > 0) {
            startedHr++;
        }

        /**
         * This can happen only if the start time is after 11 PM ie., the minute
         * value is > 0. Hence discard the start day. If not calculate the work
         * hours in the start day. (Only if startDate is less than endDate)
         */
        if (startedHr <= 23 && startDateWithoutTime.compareTo(endDateWithoutTime) < 0) {

            UpdateDelayMin.GAgeHoursEnum startedHourValue = UpdateDelayMin.GAgeHoursEnum.values()[startedHr];
            workingTimeInMins += (getNumberOfWorkHoursInAWorkDay(
                    truncate(cal.getTime()),
                    cal.get(Calendar.DAY_OF_WEEK),
                    businessUnit,
                    EnumSet.range(startedHourValue, UpdateDelayMin.GAgeHoursEnum.H24).toArray()) * 60);
        }
        /**
         * STEP3 : Account for the minute value in start time. This captures the
         * minutes worked before the next hour
         * ( Only if startDate is less than endDate
         *  or
         *  startDate is same as endDate and but action hours are not same)
         */
        int prevToStartedHour = startedHr - 1;
        int statrtedHourInWorkDay = 0;
        if(prevToStartedHour >= 0) {
            UpdateDelayMin.GAgeHoursEnum startedHourMinus = UpdateDelayMin.GAgeHoursEnum.values()[prevToStartedHour];
            statrtedHourInWorkDay = checkCurrentHourInWorkDay(truncate(cal.getTime()), cal.get(Calendar.DAY_OF_WEEK), businessUnit,  startedHourMinus.getHourOfTheDayIndicator());
            if(statrtedHourInWorkDay == 1 && (startDateWithoutTime.compareTo(endDateWithoutTime) < 0 || (startDateWithoutTime.compareTo(endDateWithoutTime) == 0 && startDate.getHours() != endDate.getHours()))) {
                if(startedMin > 0) {
                    workingTimeInMins += (59 - startedMin);
                }
            }
        }


        /**
         * STEP 4 : Determine the sum of working hours on the end date
         */
        cal.setTime(endDate);
        int endedHr = cal.get(Calendar.HOUR_OF_DAY);
        int endedMin = cal.get(Calendar.MINUTE);
        int prevToEndedHour = endedHr - 1;
        if(startDateWithoutTime.compareTo(endDateWithoutTime) == 0 && (startedHr < endedHr)) {
            /**
             * IF START AND END IS ON SAME DAY BUT NO IN SAME HOURS
             */
            UpdateDelayMin.GAgeHoursEnum startedHourValue = UpdateDelayMin.GAgeHoursEnum.values()[startedHr];
            UpdateDelayMin.GAgeHoursEnum endedHourValue = UpdateDelayMin.GAgeHoursEnum.values()[prevToEndedHour];
            workingTimeInMins += (getNumberOfWorkHoursInAWorkDay(
                    truncate(cal.getTime()),
                    cal.get(Calendar.DAY_OF_WEEK),
                    businessUnit,
                    EnumSet.range(startedHourValue, endedHourValue).toArray()) * 60);
        } else if( startDateWithoutTime.compareTo(endDateWithoutTime) < 0 && prevToEndedHour >= 0 ){
            /**
             * IF END HOUR IS BY MIDNIGHT, IGNORE CALCULATING FOR THE DAY SINCE WE
             * NEED TO ACCOUNT ONLY FOR THE MINUTES
             */
            UpdateDelayMin.GAgeHoursEnum endedHourValue = UpdateDelayMin.GAgeHoursEnum.values()[prevToEndedHour];
            if (!UpdateDelayMin.GAgeHoursEnum.H1.equals(endedHourValue)) {
                workingTimeInMins += (getNumberOfWorkHoursInAWorkDay(
                        truncate(cal.getTime()),
                        cal.get(Calendar.DAY_OF_WEEK),
                        businessUnit,
                        EnumSet.range(UpdateDelayMin.GAgeHoursEnum.H1, endedHourValue).toArray()) * 60);
            }
        }
        /**
         * STEP5 : Account for the minute value in end time. This captures the
         * minutes worked before the next hour
         */
        /** Do  not need to add minutes if the endhour is last working hour and
         * minutes are falling out of working hour range
         *
         * Utilizing getNumberOfWorkHoursInAWorkDay method by provinding endhour as the start of range and endhour + 1 as the
         * end of range. If End hour is the last hour of current working day then the minutes will be 60 and in that case no need
         * to add the endMin to workingTimeMins
         *
         */
        // GAgeHoursEnum endedHourValue = GAgeHoursEnum.values()[--endedHr];
        UpdateDelayMin.GAgeHoursEnum endHourValuePlus = UpdateDelayMin.GAgeHoursEnum.values()[endedHr];
        int endedHourInWorkDay = checkCurrentHourInWorkDay(truncate(cal.getTime()), cal.get(Calendar.DAY_OF_WEEK), businessUnit,  endHourValuePlus.getHourOfTheDayIndicator());
        if(endedHourInWorkDay == 1 && ((startDateWithoutTime.compareTo(endDateWithoutTime) != 0 && startDate.getHours() != endDate.getHours()) || (startDateWithoutTime.compareTo(endDateWithoutTime) == 0 && startDate.getHours() != endDate.getHours()))){
            workingTimeInMins += endedMin;
        }

        /**
         * IF START AND END DATE IS SAME AS WELL AS HOURS ARE ALSO SAME THAN REMOVE MINUTE ON WHICH NOONE WORKED
         */
//        if(startDateWithoutTime.compareTo(endDateWithoutTime) == 0 && startDate.getHours() == endDate.getHours() ){
//            workingTimeInMins -= startedMin;
//        }else
        if(startDateWithoutTime.compareTo(endDateWithoutTime) == 0 && startDate.getHours() == endDate.getHours() && endedHourInWorkDay == 1){
            workingTimeInMins = 0;
            workingTimeInMins = endedMin - startedMin;
        }
        return workingTimeInMins;
    }

    public int checkWorkDayAndGetGAgeHoursForDate(Date startDateWithoutTime, Date endDateWithoutTime, String businessUnit, String dbType) {
//        Session session = this.sessionFactory.getCurrentSession();
        return this.checkWorkDayAndGetGAgeHoursForDate(session, startDateWithoutTime, endDateWithoutTime, businessUnit, dbType);
    }

    public int checkWorkDayAndGetGAgeHoursForDate(Session session, Date startDateWithoutTime, Date endDateWithoutTime, String businessUnit, String dbType) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append(" SELECT SUM(GAH.HRS) ");
        sb.append(" FROM G_WORK_DAYS GWD ");
        if ("oracle".equalsIgnoreCase(dbType)) {
            sb.append(" INNER JOIN G_AGE_HOURS GAH ON GWD.BUSINESS_UNIT = GAH.BUSINESS_UNIT And GAH.DOW = ((TRUNC(GWD.CALENDAR_DATE) - (TRUNC(GWD.CALENDAR_DATE, 'IW')-1)) + 1) ");
        } else {
            sb.append(" INNER JOIN G_AGE_HOURS GAH ON GWD.BUSINESS_UNIT = GAH.BUSINESS_UNIT And GAH.DOW = DATEPART(WEEKDAY, GWD.CALENDAR_DATE) ");
        }
        sb.append(" WHERE ");
        sb.append(" GWD.WORK_DAY = 'T' ");
        sb.append(" AND GWD.CALENDAR_DATE >= :STARTDATEVALUE ");
        sb.append(" AND GWD.CALENDAR_DATE < :ENDDATEVALUE ");
        sb.append(" AND GWD.BUSINESS_UNIT = :BUSINESS_UNIT ");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("STARTDATEVALUE", startDateWithoutTime);
        query.setParameter("ENDDATEVALUE", endDateWithoutTime);
        Object result = query.uniqueResult();
        int totalWorkingHoursForTheDay = 0;
        if (result != null) {
            totalWorkingHoursForTheDay = Integer.parseInt(result.toString());
        }

        return totalWorkingHoursForTheDay;
    }

    public int getNumberOfWorkHoursInAWorkDay(Date dateWithoutTime, int dayofWeek, String businessUnit, Object[] workHoursToCheck) {
//        Session session = this.sessionFactory.getCurrentSession();
        return this.getNumberOfWorkHoursInAWorkDay(session, dateWithoutTime, dayofWeek, businessUnit, workHoursToCheck);
    }

    public int getNumberOfWorkHoursInAWorkDay(Session session, Date dateWithoutTime, int dayofWeek, String businessUnit, Object[] workHoursToCheck) {
        int workingHours = 0;
        if (workHoursToCheck != null && workHoursToCheck.length > 0) {
            StringBuilder sb = new StringBuilder(1024);
            sb.append(" SELECT ( \n");

            for(int i = 0; i < workHoursToCheck.length; ++i) {
                if (i != 0) {
                    sb.append(" + ");
                }

                sb.append(" (CASE WHEN ");
                sb.append(workHoursToCheck[i]);
                sb.append(" = 'T' THEN 1 ELSE 0 END)");
            }

            sb.append("\n ) AS SUM_OF_WORK_HOURS ");
            sb.append(" FROM G_AGE_HOURS GAH, G_WORK_DAYS GWD ");
            sb.append("\n WHERE ");
            sb.append(" GWD.WORK_DAY = 'T' ");
            sb.append(" AND GWD.CALENDAR_DATE = :DATEVALUE ");
            sb.append(" AND GWD.BUSINESS_UNIT = :BUSINESS_UNIT ");
            sb.append(" AND GWD.BUSINESS_UNIT = GAH.BUSINESS_UNIT ");
            sb.append(" AND GAH.DOW = :DAYOFWEEK ");
            NativeQuery query = session.createNativeQuery(sb.toString());
            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("DATEVALUE", dateWithoutTime);
            query.setParameter("DAYOFWEEK", dayofWeek);
            Object result = query.uniqueResult();
            if (result != null) {
                workingHours = Integer.parseInt(result.toString());
            }
        }

        return workingHours;
    }

    public int checkCurrentHourInWorkDay(Date dateWithoutTime, int dayofWeek, String businessUnit, int hourOftheDayIndicator) {
//        Session session = this.sessionFactory.getCurrentSession();
        int workingHours = 0;
        StringBuilder sb = new StringBuilder(1024);
        sb.append(" SELECT ( \n");
        sb.append(" (CASE WHEN H");
        ++hourOftheDayIndicator;
        sb.append(hourOftheDayIndicator);
        sb.append(" = 'T' THEN 1 ELSE 0 END)");
        sb.append("\n ) AS SUM_OF_WORK_HOURS ");
        sb.append(" FROM G_AGE_HOURS GAH, G_WORK_DAYS GWD ");
        sb.append("\n WHERE ");
        sb.append(" GWD.WORK_DAY = 'T' ");
        sb.append(" AND GWD.CALENDAR_DATE = :DATEVALUE ");
        sb.append(" AND GWD.BUSINESS_UNIT = :BUSINESS_UNIT ");
        sb.append(" AND GWD.BUSINESS_UNIT = GAH.BUSINESS_UNIT ");
        sb.append(" AND GAH.DOW = :DAYOFWEEK ");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("DATEVALUE", dateWithoutTime);
        query.setParameter("DAYOFWEEK", dayofWeek);
        Object result = query.uniqueResult();
        if (result != null) {
            workingHours = Integer.parseInt(result.toString());
        }

        return workingHours;
    }

    String getSqlStringForCalculation (String tablename, String databaseType) {
        StringBuilder sql  = new StringBuilder();
        sql.append("SELECT * FROM ");
        sql.append(tablename);
        if ("oracle".equalsIgnoreCase(databaseType)) {
            sql.append("\n WHERE ACTION_DATE > to_date('04-Jan-2023','DD-MON-YYYY')");
        } else {
            sql.append("\n WHERE ACTION_DATE > '20230104'");
        }

        return sql.toString();
    }

    void updateApqAgingTable(String databaseType, List<GBusinessUnitExt> gBusinessUnitExtList) {

        String sql = getSqlStringForCalculation("APQ_AGING", databaseType);
        NativeQuery query = session.createNativeQuery(sql);
        query.addEntity(ApqAging.class);
        List<ApqAging> apqAgingList = query.list();
        long recordCount = 0L;
        long totalRecords = apqAgingList.size();
        for(ApqAging item: apqAgingList) {
            recordCount = recordCount + 1;
            MainMenu.initiateIndeterminateProgressBar("Updating record " + recordCount + " of " + totalRecords);

            int delaymin = getWorkingTimeBetweenTheDates(item.getPrevActionDate(), item.getActionDate(), item.getBusinessUnit(), databaseType, gBusinessUnitExtList);
            item.setDelayMin(Long.valueOf(delaymin));
            session.update(item);

        }
    }

    void updateCaAgingTable(String databaseType, List<GBusinessUnitExt> gBusinessUnitExtList) {

        String sql = getSqlStringForCalculation("CA_AGING", databaseType);
        NativeQuery query = session.createNativeQuery(sql);
        query.addEntity(CaAging.class);
        List<CaAging> caAgingList = query.list();
        long recordCount = 0L;
        long totalRecords = caAgingList.size();
        for(CaAging item: caAgingList) {
            recordCount = recordCount + 1;
            MainMenu.initiateIndeterminateProgressBar("Updating record " + recordCount + " of " + totalRecords);

            int delaymin = getWorkingTimeBetweenTheDates(item.getPrevActionDate(), item.getActionDate(), item.getBusinessUnit(), databaseType, gBusinessUnitExtList);
            item.setDelayMin(Long.valueOf(delaymin));
            session.update(item);

        }


    }

    void updateChAgingTable(String databaseType, List<GBusinessUnitExt> gBusinessUnitExtList) {

        String sql = getSqlStringForCalculation("CH_AGING", databaseType);
        NativeQuery query = session.createNativeQuery(sql);
        query.addEntity(ChAging.class);
        List<ChAging> chAgingList = query.list();
        long recordCount = 0L;
        long totalRecords = chAgingList.size();
        for(ChAging item: chAgingList) {
            recordCount = recordCount + 1;
            MainMenu.initiateIndeterminateProgressBar("Updating record " + recordCount + " of " + totalRecords);

            int delaymin = getWorkingTimeBetweenTheDates(item.getPrevActionDate(), item.getActionDate(), item.getBusinessUnit(), databaseType, gBusinessUnitExtList);
            item.setDelayMin(Long.valueOf(delaymin));
            session.update(item);

        }


    }

    void updateCmAgingTable(String databaseType, List<GBusinessUnitExt> gBusinessUnitExtList) {

        String sql = getSqlStringForCalculation("CM_AGING", databaseType);
        NativeQuery query = session.createNativeQuery(sql);
        query.addEntity(CmAging.class);
        List<CmAging> cmAgingList = query.list();
        long recordCount = 0L;
        long totalRecords = cmAgingList.size();
        for(CmAging item: cmAgingList) {
            recordCount = recordCount + 1;
            MainMenu.initiateIndeterminateProgressBar("Updating record " + recordCount + " of " + totalRecords);

            int delaymin = getWorkingTimeBetweenTheDates(item.getPrevActionDate(), item.getActionDate(), item.getBusinessUnit(), databaseType, gBusinessUnitExtList);
            item.setDelayMin(Long.valueOf(delaymin));
            session.update(item);

        }


    }

    void updateDmAgingTable(String databaseType, List<GBusinessUnitExt> gBusinessUnitExtList) {

        String sql = getSqlStringForCalculation("DM_AGING", databaseType);
        NativeQuery query = session.createNativeQuery(sql);
        query.addEntity(DmAging.class);
        List<DmAging> dmAgingList = query.list();
        long recordCount = 0L;
        long totalRecords = dmAgingList.size();
        for(DmAging item: dmAgingList) {
            recordCount = recordCount + 1;
            MainMenu.initiateIndeterminateProgressBar("Updating record " + recordCount + " of " + totalRecords);

            int delaymin = getWorkingTimeBetweenTheDates(item.getPrevActionDate(), item.getActionDate(), item.getBusinessUnit(), databaseType, gBusinessUnitExtList);
            item.setDelayMin(Long.valueOf(delaymin));
            session.update(item);

        }


    }

    void updateFmeAgingTable(String databaseType, List<GBusinessUnitExt> gBusinessUnitExtList) {

        String sql = getSqlStringForCalculation("FME_AGING", databaseType);
        NativeQuery query = session.createNativeQuery(sql);
        query.addEntity(FmeAging.class);
        List<FmeAging> fmeAgingList = query.list();
        long recordCount = 0L;
        long totalRecords = fmeAgingList.size();
        for(FmeAging item: fmeAgingList) {
            recordCount = recordCount + 1;
            MainMenu.initiateIndeterminateProgressBar("Updating record " + recordCount + " of " + totalRecords);

            int delaymin = getWorkingTimeBetweenTheDates(item.getPrevActionDate(), item.getActionDate(), item.getBusinessUnit(), databaseType, gBusinessUnitExtList);
            item.setDelayMin(Long.valueOf(delaymin));
            session.update(item);

        }


    }

    void updateNcAgingTable(String databaseType, List<GBusinessUnitExt> gBusinessUnitExtList) {

        String sql = getSqlStringForCalculation("NC_AGING", databaseType);
        NativeQuery query = session.createNativeQuery(sql);
        query.addEntity(NcAging.class);
        List<NcAging> ncAgingList = query.list();
        long recordCount = 0L;
        long totalRecords = ncAgingList.size();
        for(NcAging item: ncAgingList) {
            recordCount = recordCount + 1;
            MainMenu.initiateIndeterminateProgressBar("Updating record " + recordCount + " of " + totalRecords);

            int delaymin = getWorkingTimeBetweenTheDates(item.getPrevActionDate(), item.getActionDate(), item.getBusinessUnit(), databaseType, gBusinessUnitExtList);
            item.setDelayMin(Long.valueOf(delaymin));
            session.update(item);

        }


    }

    void updateRskAgingTable(String databaseType, List<GBusinessUnitExt> gBusinessUnitExtList) {

        String sql = getSqlStringForCalculation("RSK_AGING", databaseType);
        NativeQuery query = session.createNativeQuery(sql);
        query.addEntity(RskAging.class);
        List<RskAging> rskAgingList = query.list();
        long recordCount = 0L;
        long totalRecords = rskAgingList.size();
        for(RskAging item: rskAgingList) {
            recordCount = recordCount + 1;
            MainMenu.initiateIndeterminateProgressBar("Updating record " + recordCount + " of " + totalRecords);

            int delaymin = getWorkingTimeBetweenTheDates(item.getPrevActionDate(), item.getActionDate(), item.getBusinessUnit(), databaseType, gBusinessUnitExtList);
            item.setDelayMin(Long.valueOf(delaymin));
            session.update(item);

        }


    }


    void updateDelayMinInAgingTable(String databaseType) {
        List<GBusinessUnitExt> businessUnitTimeZoneList = preloadBusinessUnitTimeZones();
        Log.appendLog("Updating Delaymin in APQ aging table.");
        updateApqAgingTable(databaseType, businessUnitTimeZoneList);
        Log.appendLog("Updating Delaymin in CA aging table.");
        updateCaAgingTable(databaseType, businessUnitTimeZoneList);
        Log.appendLog("Updating Delaymin in CH aging table.");
        updateChAgingTable(databaseType, businessUnitTimeZoneList);
        Log.appendLog("Updating Delaymin in CM aging table.");
        updateCmAgingTable(databaseType, businessUnitTimeZoneList);
        Log.appendLog("Updating Delaymin in DM aging table.");
        updateDmAgingTable(databaseType, businessUnitTimeZoneList);
        Log.appendLog("Updating Delaymin in FME aging table.");
        updateFmeAgingTable(databaseType, businessUnitTimeZoneList);
        Log.appendLog("Updating Delaymin in NC aging table.");
        updateNcAgingTable(databaseType, businessUnitTimeZoneList);
        Log.appendLog("Updating Delaymin in RSK aging table.");
        updateRskAgingTable(databaseType, businessUnitTimeZoneList);
    }

    public List<GBusinessUnitExt> preloadBusinessUnitTimeZones () {
        StringBuilder sql  = new StringBuilder();
        sql.append("SELECT GBUE.BUSINESS_UNIT, GBUE.TIME_ZONE_ID \n");
        sql.append("FROM G_BUSINESS_UNIT GBU \n");
        sql.append("LEFT JOIN G_BUSINESS_UNIT_EXT GBUE on GBU.G_BUSINESS_UNIT_PK = GBUE.G_BUSINESS_UNIT_PK \n");
        sql.append("WHERE GBU.BUSINESS_UNIT_REV = \n");
        sql.append("(Select MAX(GBU2.BUSINESS_UNIT_REV) \n");
        sql.append("From G_BUSINESS_UNIT GBU2 \n");
        sql.append("Where GBU2.BUSINESS_UNIT = GBU.BUSINESS_UNIT) \n");
        sql.append("And GBUE.BUSINESS_UNIT IS NOT NULL \n");
        NativeQuery query = session.createNativeQuery(sql.toString());
        List<Object[]> queryResult = query.list();
        List<GBusinessUnitExt> gBusinessUnitExtList = new ArrayList<>();
        for (Object[] element : queryResult) {
            GBusinessUnitExt record = new GBusinessUnitExt();
            record.setBusinessUnit((String)element[0]);
            record.setTimeZoneId((String)element[1]);
            gBusinessUnitExtList.add(record);
        }
        return gBusinessUnitExtList;
    }

    public Date getDBCurrentDate() {
        String tsString = null;
        Date currentDate = null;
        try {
            StringBuilder sql = new StringBuilder(1024);
            if ("Oracle".equals(dbType)) {
                sql.append("SELECT TO_CHAR(systimestamp, 'YYYY-MM-DD HH24:MI:SS') FROM DUAL");
            } else {
                sql.append("SELECT CONVERT(VARCHAR(19), GETDATE(), 20)");
            }
            NativeQuery query = session.createNativeQuery(sql.toString());

            tsString = (String) query.uniqueResult();

        } catch (Throwable th) {
            th.printStackTrace();
        } finally {
            Timestamp ts = Timestamp.valueOf(tsString);
            currentDate = new Date(ts.getTime());
        }
        return currentDate;
    }

    public String getCheckUpdateFilename(String dbType) {
        String checkUpdateFilename = null;
        if ("oracle".equalsIgnoreCase(dbType)) {
            checkUpdateFilename = "o230228zz";
        } else if ("mssql".equalsIgnoreCase(dbType)) {
            checkUpdateFilename = "m230228zz";
        }
        return checkUpdateFilename;
    }

    public boolean checkUpdate(String dbType) throws Exception {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT UPDATE_FILENAME FROM SQL_UPDATE WHERE UPDATE_FILENAME = :checkUpdateFilename AND 1 = 1");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("checkUpdateFilename", getCheckUpdateFilename(dbType));
        List<String> items = query.list();
        return items.isEmpty();
    }


    public void setUpdated(String dbType) throws Exception {
        Date now = getDBCurrentDate();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("INSERT INTO SQL_UPDATE (UPDATE_FILENAME, VERSION, STARTED, COMPLETED) \n");
        sql.append("VALUES (:checkUpdateFilename, '10.0.0.17', :now, :now)");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("checkUpdateFilename", getCheckUpdateFilename(dbType));
        query.setParameter("now", now);
        query.executeUpdate();
    }

    public void updateDelayMin(ConnectionSettings connectionSettings) throws Exception {
        try {
            Log.appendLog("Delaymin is being updated in all aging tables.");
            dbType = connectionSettings.getDatabaseType();
            sessionFactory = new GetSessionFactoryForConfiguration().getSessionFactoryForConfiguration(connectionSettings);
            session = sessionFactory.openSession();
            if(!checkUpdate(dbType)) {
                session.close();
                sessionFactory.close();
                return;
            }
            Transaction tx = null;
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            updateDelayMinInAgingTable(connectionSettings.getDatabaseType());
            setUpdated(dbType);
            tx.commit();

        } catch (Exception e) {
            Log.appendLog(e.getMessage(), e);
            e.printStackTrace();

        } finally {
            Log.appendLog("Updates to delaymin for all aging tables have been completed.");
            session.close();
            sessionFactory.close();

        }
    }

    public Date convertTimeZone(Date date, String sourceTimeZoneId, String targetTimeZoneId)  {
        if(date == null) {
            return null;
        }
        if(!shouldConvertTimeZone(date)) {
            return date;
        }
        ZoneId fromTimeZone = ZoneId.of(sourceTimeZoneId);
        ZoneId toTimeZone = ZoneId.of(targetTimeZoneId);

        LocalDateTime localDateTime = date.toInstant()
                .atZone(ZoneId.systemDefault())
                .toLocalDateTime();
        ZonedDateTime sourceZonedDateTime = ZonedDateTime.of(localDateTime, fromTimeZone);
        ZonedDateTime targetZonedDateTime = sourceZonedDateTime.withZoneSameInstant(toTimeZone);
        return Timestamp.valueOf(targetZonedDateTime.toLocalDateTime());
    }

    public boolean shouldConvertTimeZone(Date date) {
        return !truncate(date).equals(date);
    }

    public GBusinessUnit getGBusinessUnit(String businessUnit, Session session) {
        DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(GBusinessUnit.class);
        Projection proj = Projections.max("businessUnitRev");
        maxRevisionQuery.add(Restrictions.eq("businessUnit", businessUnit));
        maxRevisionQuery.add(Restrictions.eq("RStatus", "A"));
        maxRevisionQuery.setProjection(proj);

        Criteria cr = session.createCriteria(GBusinessUnit.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Subqueries.propertyEq("businessUnitRev", maxRevisionQuery));
        GBusinessUnit gBusinessUnit = (GBusinessUnit) cr.uniqueResult();
        return gBusinessUnit;
    }

    @Transactional
    public String getBuTimeZone(GBusinessUnit gBusinessUnit, Session session, String dbType) {
        String buTimeZone = null;
        if (gBusinessUnit != null && gBusinessUnit.getgBusinessUnitExt() != null) {
            buTimeZone = gBusinessUnit.getgBusinessUnitExt().getTimeZoneId();
        } else {
            buTimeZone = getDatabaseServerTimeZoneId(session, dbType);
        }
        return buTimeZone;
    }

    public String getDatabaseServerTimeZoneId(Session session, String dbType) {
        String offset = getDatabaseTimeZoneOffset(session, dbType);
        List<TimeZoneInfo> allTimeZoneList = getAllTimeZoneList();
        List<TimeZoneInfo> timeZoneInfoListOfCurrentOffset = allTimeZoneList.stream().filter(timeZoneInfo -> timeZoneInfo.getOffset().equals(offset))
                .collect(Collectors.toList());
        return timeZoneInfoListOfCurrentOffset.get(0).getZoneId();
    }

    public String getDatabaseTimeZoneOffset(Session session, String dbType) {
        String offsetString = null;
        try {
            StringBuilder sql = new StringBuilder(1024);
            if ("oracle".equalsIgnoreCase(dbType)) {
                sql.append("SELECT TO_CHAR(SYSTIMESTAMP, 'TZR') FROM dual");
            } else {
                sql.append("SELECT  FORMAT(SYSDATETIMEOFFSET(), 'zzz')");
            }
            NativeQuery query = session.createNativeQuery(sql.toString());
            offsetString = (String) query.uniqueResult();
        } catch (Exception ex) {
            ex.printStackTrace();
            Log.appendLog("Error encountered while trying to get the DB Timezone Offset");
        }
        return offsetString;
    }

    public List<TimeZoneInfo> getAllTimeZoneList() {
        Set<String> timeZones = ZoneId.getAvailableZoneIds();
        LocalDateTime localDateTime = LocalDateTime.now();
        List<TimeZoneInfo> timeZoneInfoList = new ArrayList<>();

        for(String zoneId : timeZones) {
            // Excluding deprecated Unix timezones (starting with SystemV)
            if (zoneId.contains("SystemV")) {
                continue;
            }
            TimeZoneInfo timeZoneInfo = new TimeZoneInfo();
            ZonedDateTime zonedDateTime = localDateTime.atZone(ZoneId.of(zoneId));
            ZoneOffset zoneOffset = zonedDateTime.getOffset();
            String offset = zoneOffset.getId().replaceAll("Z", "+00:00");

            timeZoneInfo.setZoneId(zoneId);
            timeZoneInfo.setOffset(offset);
            timeZoneInfo.generateLabel();
            timeZoneInfoList.add(timeZoneInfo);
        }
        return timeZoneInfoList;
    }
}
