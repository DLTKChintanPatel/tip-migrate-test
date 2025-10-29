// LINT_TAG 6ADC8448A3581A55E699936A95665024353687AFA475B9A4B99365168DFD37C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.ConditionalFormat;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.dto.CurrentDateResponseDTO;
import com.tiptech.tipqadatamodel.dto.MemoTextForReportDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QuerySpecificDTO;
import com.tiptech.tipqadatamodel.dto.TimeZoneInfo;
import com.tiptech.tipqadatamodel.dto.TimeZoneListDTO;
import com.tiptech.tipqadatamodel.util.*;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import net.sf.jasperreports.engine.JasperReport;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import javax.imageio.ImageIO;
import java.awt.*;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.lang.reflect.Method;
import java.math.BigDecimal;
import java.net.HttpURLConnection;
import java.net.InetAddress;
import java.net.URL;
import java.sql.SQLException;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Base64;
import java.util.Collection;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.Stack;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author Paul
 */
@Service(value = "UtilService")
@Scope("singleton")
public class UtilService {

    final static Logger logger = LogManager.getLogger(UtilService.class);
    
    @Autowired
    private GApprovalGroupsDAO gApprovalGroupsDAO;
    
    @Autowired
    private UserDAO userDAO;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private DynamicReportService dynamicReportService;

    static Set<String> selfClosingHtmlElements = new HashSet<>(Arrays.asList("area", "base", "br", "col", "embed", "hr",
            "img", "input", "link", "meta", "param", "source", "track", "wbr"));
       
    public String loginOrGroup(String name, String bu) {
        if ( name == null ) {
            return "";
        }
        StringBuilder fName = new StringBuilder(256);
        if ( name.toUpperCase().equals(name) ) {
            // group name
            List<String> bUnits = new ArrayList<>();
            bUnits.add(bu);
            GApprGroups gApprGroups = gApprovalGroupsDAO.getGApprovalGroups(bUnits, name);
            if ( gApprGroups != null ) {
                fName.append(gApprGroups.getGroupName());
            }
        } else if ( name.toLowerCase().equals(name) ) {
            // login name
            AcIds acIds = userDAO.getAcIds(name);
            if ( acIds != null ) {
                fName.append(acIds.getFirstname());
                if ( fName.length() > 0 ) {
                    fName.append(" ");
                }
                fName.append(acIds.getLastname());
            }
        }
        if ( fName.length() < 1 ) {
            fName.append(name);
        }
        return fName.toString();
    }

    public AcIds loginDetails(String name, String bu) {
        if ( name == null ) {
            return null;
        }
        AcIds acIds = userDAO.getAcIds(name);
        return acIds;
    }
    
    public boolean hasSupplierSiteCodeAccess(String supplier, String siteCode) {
        boolean hasAccess = false;
        boolean manageBySiteCode = userInfo.isActivateSupplierBySiteCode();
         
        if ( StringUtils.isEmpty(userInfo.getRestrictSupplier()) || !manageBySiteCode) {
            hasAccess = true;
        }else{
            if ( StringUtils.isEmpty(supplier) || (StringUtils.isEmpty(siteCode) && manageBySiteCode) ) {
                return false;
            }
            Map<String, Set<String>> siteCodesBySupplierNum = userInfo.getSiteCodesBySupplierNum();
            Set<String> supSites = null;
            if ( siteCodesBySupplierNum != null && manageBySiteCode) {
                supSites = siteCodesBySupplierNum.get(supplier);
                if ( supSites != null && supSites.contains(siteCode) ) {
                    hasAccess = true;
                }
            }else{
                hasAccess = true;
            }
        }
        return hasAccess;
    }
    
    public CurrentDateResponseDTO getCurrentUTCDate() throws SQLException{
        CurrentDateResponseDTO response = new CurrentDateResponseDTO();
        response.setCurrentDate(dateUtils.getCurrentUTCDate());
        return response;
    }

    public int compareWithDefaultDate(Date dateToBeCompared) throws ParseException {
        SimpleDateFormat sdfo = new SimpleDateFormat("yyyy-MM-dd");
        Date defaultDate = sdfo.parse("1970-01-01");

        return dateToBeCompared.compareTo(defaultDate);
    }

    public String getCurrentLoginId() {
        String loginId;
        try {
            loginId = userInfo.getLoginId();
        } catch (Exception ex) {
            loginId = EnumTypes.LOG_MESSAGE.SYSTEM.getValue();
        }
        return loginId;
    }

    /*
        this method is written to remove image tag from memo text html under issue TWJ-2192
        this is a temporary solution. we need to find a better and permanent solution to include image in the pdf
     */
    public String removeImageTagFromHtml(String htmlText) {
        String regexToRemoveImage = "<img .*?>";
        return isNullorEmpty(htmlText) ? htmlText : htmlText.replaceAll(regexToRemoveImage, "");
    }

    public List<MemoTextForReportDTO> getMemoTextForReportDTO(String htmlText) {
        List<MemoTextForReportDTO> memoTextForReportDTOList = new ArrayList<>();
        if (isNullorEmpty(htmlText)) {
            return memoTextForReportDTOList;
        }

        int startIndex = 0;

        Stack<String> openedTagNames = new Stack<>();
        Stack<String> openedTags = new Stack<>();
        String prefix = "";

        String regexToFindHtmlTag = "<[^<]+?>";
        Pattern htmlTagPattern = Pattern.compile(regexToFindHtmlTag);
        Matcher matcher = htmlTagPattern.matcher(htmlText);

        while (matcher.find()) {
            String tag = matcher.group();
            String tagName = getTagName(tag);
            boolean isImage = tagName.equalsIgnoreCase("img");
            Long customElementId = isCustomElementTag(tag);
            if (isImage || customElementId != null) {
                if(startIndex != matcher.start()) {
                    String text = getSubHtmlText(htmlText, startIndex, matcher.start(), openedTagNames, prefix);
                    if(!isNullorEmpty(text) && text.contains("<table")) {
                        List<MemoTextForReportDTO> htmlTables = splitHtmlTables(text);
                        memoTextForReportDTOList.addAll(htmlTables);
                    } else {
                        memoTextForReportDTOList.add(new MemoTextForReportDTO(text));
                    }
                    startIndex = matcher.start();
                }
                prefix = String.join("\n", openedTags);
            }
            if (isImage) {
                try {
                    BufferedImage image = getImageFromHtml(tag);
                    if (image != null) {
                        if((tag.contains("width") || tag.contains("height"))) {
                            int imageWidth = 0;
                            int imageHeight = 0;
                            
                            // Use regex to extract width and height values more robustly
                            try {
                                java.util.regex.Pattern widthPattern = java.util.regex.Pattern.compile("width\\s*=\\s*[\"']?([0-9]+)(?:px)?[\"']?", java.util.regex.Pattern.CASE_INSENSITIVE);
                                java.util.regex.Matcher widthMatcher = widthPattern.matcher(tag);
                                if (widthMatcher.find()) {
                                    imageWidth = Integer.parseInt(widthMatcher.group(1));
                                }
                            } catch (Exception e) {
                                logger.warn("Failed to parse width from tag: " + tag, e);
                            }
                            
                            try {
                                java.util.regex.Pattern heightPattern = java.util.regex.Pattern.compile("height\\s*=\\s*[\"']?([0-9]+)(?:px)?[\"']?", java.util.regex.Pattern.CASE_INSENSITIVE);
                                java.util.regex.Matcher heightMatcher = heightPattern.matcher(tag);
                                if (heightMatcher.find()) {
                                    imageHeight = Integer.parseInt(heightMatcher.group(1));
                                }
                            } catch (Exception e) {
                                logger.warn("Failed to parse height from tag: " + tag, e);
                            }

                            //Resize buffered image to match spc inst html img
                            Image tmp = image.getScaledInstance(imageWidth != 0 ? imageWidth : image.getWidth(), imageHeight != 0 ? imageHeight : image.getHeight(), Image.SCALE_SMOOTH);
                            BufferedImage resizedImage = new BufferedImage(imageWidth != 0 ? imageWidth : image.getWidth(), imageHeight != 0 ? imageHeight : image.getHeight(), BufferedImage.TYPE_INT_ARGB);

                            Graphics2D g2d = resizedImage.createGraphics();
                            g2d.drawImage(tmp, 0, 0, null);
                            g2d.dispose();
                            memoTextForReportDTOList.add(new MemoTextForReportDTO(resizedImage));

                        } else {
                            memoTextForReportDTOList.add(new MemoTextForReportDTO(image));
                        }
                        startIndex = matcher.end();
                    }
                } catch (Exception ex) {
                    System.out.println("Error generating image from HTML : " + ex.getMessage());
                    logger.error("Error generating image from HTML : ", ex);
                    // Skip image processing and continue with report generation
                    startIndex = matcher.end();
                }
            } else if (customElementId != null) {
                memoTextForReportDTOList.add(new MemoTextForReportDTO(customElementId));
                startIndex = matcher.end();
            }
            int numberOfAddedElements = addOrRemoveHtmlTagFromStack(tag, tagName, openedTags, openedTagNames);
            if(numberOfAddedElements > 0 && customElementId != null) {
                startIndex = removeCurrentOpenedElement(matcher, htmlText.length(), openedTags, openedTagNames);
            }
        }

        if (startIndex < htmlText.length()) {
            String text = getSubHtmlText(htmlText, startIndex, htmlText.length(), openedTagNames, prefix);
            if(!isNullorEmpty(text) && text.contains("<table")) {
                List<MemoTextForReportDTO> htmlTables = splitHtmlTables(text);
                memoTextForReportDTOList.addAll(htmlTables);
            } else {
                memoTextForReportDTOList.add(new MemoTextForReportDTO(text));
            }
        }
        return memoTextForReportDTOList;
    }

    public List<MemoTextForReportDTO> splitHtmlTables(String text) {
        List<MemoTextForReportDTO> memoTextForReportDTOList = new ArrayList<>();
        int n = 0;
        while(n < text.length()) {
            //find table
            int index = text.indexOf("<table", n);
            if(index >= 0) {
                memoTextForReportDTOList.add(new MemoTextForReportDTO(text.substring(n, index)));
                int closingTag = text.indexOf("/table>", index+7);
                String tableText = text.substring(index, closingTag+7);
                tableText = tableText.replace("class=\"table table-bordered\"", "border=\"1\" style=\"border-collapse:collapse\"");
                MemoTextForReportDTO rptDto = new MemoTextForReportDTO();
                rptDto.setHtmlTable(tableText);
                Pair<JasperReport, Collection> dynamicReport = dynamicReportService.createSubReportForHTMLTable(tableText);
                if(dynamicReport != null) {
                    rptDto.setDynamicReport(dynamicReport.getLeft());
                    rptDto.setDynamicReportData(dynamicReport.getRight());
                }
                memoTextForReportDTOList.add(rptDto);
                n = closingTag+7;
            } else {
                memoTextForReportDTOList.add(new MemoTextForReportDTO(text.substring(n, text.length())));
                break;
            }
        }
        return memoTextForReportDTOList;
    }

    /**
     * Extracts and converts an image from HTML image element source to BufferedImage.
     * Supports both HTTP URLs (with timeout configurations) and base64 data URLs.
     */
    public BufferedImage getImageFromHtml(String htmlImageSource) throws IOException {
        BufferedImage image = null;
        String imageSrc = getImageSrcFromImageElement(htmlImageSource);
        if(imageSrc.startsWith("http")) {
            String url = imageSrc.replace(" ", "%20");
            HttpURLConnection connection = (HttpURLConnection) new URL(url).openConnection();
            connection.setRequestProperty("User-Agent", "TIP-QA-System/" + VersionInfoService.getApplicationVersion());
            connection.setRequestProperty("Accept", "image/*");
            connection.setConnectTimeout(5000);
            connection.setReadTimeout(10000);
            InputStream imageStream = connection.getInputStream();
            image = ImageIO.read(imageStream);
        } else if(imageSrc.startsWith("data:image")) {
            String imageData = imageSrc.split(",")[1];
            byte[] imageBytes = Base64.getDecoder().decode(imageData);
            InputStream imageStream = new ByteArrayInputStream(imageBytes);
            image = ImageIO.read(imageStream);
        }
        return  image;
    }

    public String getImageSrcFromImageElement(String imageElement) {
        String regexToFindSrc = "src=\".*?\"";
        Pattern pattern = Pattern.compile(regexToFindSrc);
        Matcher matcher = pattern.matcher(imageElement);
        String source = matcher.find() ? matcher.group() : "";
        if(source.contains("\"")) {
            source = source.split("\"")[1];
        }
        return source;
    }

    private int removeCurrentOpenedElement(Matcher matcher, int defaultValue, Stack<String> openedTags, Stack<String> openedTagNames) {
        // TODO: need to clean up if not used
        int reduceLengthTo = openedTagNames.size() - 1;
        int lastIndex = matcher.end();
        while (openedTagNames.size() > reduceLengthTo && matcher.find()) {
            String tag = matcher.group();
            String tagName = getTagName(tag);
            addOrRemoveHtmlTagFromStack(tag, tagName, openedTags, openedTagNames);
            lastIndex = matcher.end();
        }
        return openedTagNames.size() > reduceLengthTo ? defaultValue : lastIndex;
    }

    /**
     *
     * @param tag
     * @param tagName
     * @param openedTags
     * @param openedTagNames
     * @return 1 if tag added, -x if x number of tag removed, 0 if neither add nor remove
     */
    private int addOrRemoveHtmlTagFromStack(String tag, String tagName, Stack<String> openedTags, Stack<String> openedTagNames) {
        int numberOfOperations = 0;
        if (isClosingTag(tag, tagName)) {
            if ((!isSelfClosingTag(tag, tagName)) && openedTagNames.search(tagName) >= 0) {
                while (!openedTagNames.isEmpty()) {
                    String topTagName = openedTagNames.pop();
                    openedTags.pop();
                    numberOfOperations--;
                    if (topTagName.equalsIgnoreCase(tagName)) {
                        break;
                    }
                }
            }
        } else {
            openedTags.push(tag);
            openedTagNames.push(tagName);
            numberOfOperations++;
        }
        return numberOfOperations;
    }

    private String getSubHtmlText(String htmlText, int beginIndex, int endIndex, Stack<String> openedTagName, String prefix) {
        StringBuilder text = new StringBuilder();
        if(beginIndex != endIndex) {
            text.append(prefix);
            text.append(htmlText, beginIndex, endIndex);
            text.append(openedTagName.stream().map(name -> "</" + name + ">").collect(Collectors.joining("\n")));
        }
        return text.toString();
    }

    private Long isCustomElementTag(String tag) {
        Long id = null;
        if (tag.contains("class=\"customElement\"")) {
            Pattern pattern = Pattern.compile(" id=\\\"");
            Matcher matcher = pattern.matcher(tag);
            if (matcher.find()) {
                int startIndex = matcher.end();
                int endIndex = startIndex;
                while (endIndex < tag.length()) {
                    if (tag.charAt(endIndex) == '\"') {
                        break;
                    }
                    endIndex++;
                }
                if (endIndex != startIndex) {
                    try {
                        id = Long.valueOf(tag.substring(startIndex, endIndex));
                    } catch (Throwable e) {
                        logger.error("Could not parse custom element id from tag");
                    }
                }
            }
        }
        return id;
    }

    private String getTagName(String tag) {
        String regex = "(\\w+)";
        Pattern pattern = Pattern.compile(regex);
        Matcher matcher = pattern.matcher(tag);
        return matcher.find() ? matcher.group() : "";
    }

    private boolean isClosingTag(String tag, String tagName) {
        return isSelfClosingTag(tag, tagName) || tag.contains("</");
    }

    private boolean isSelfClosingTag(String tag, String tagName) {
        return selfClosingHtmlElements.contains(tagName) || tag.contains("/>");
    }

    public TimeZoneListDTO getAllTimeZoneInfo() {
        TimeZoneListDTO timeZoneListDTO = new TimeZoneListDTO();
        List<TimeZoneInfo> timeZoneInfos = dateUtils.getAllTimeZoneList();
        timeZoneInfos.sort(TimeZoneInfo.timeZoneInfoComparator);
        timeZoneListDTO.setTimeZoneList(timeZoneInfos);
        timeZoneListDTO.setCurrentServerTimeZone(dateUtils.getDatabaseServerTimeZoneId());
        return timeZoneListDTO;
    }

    public long processReordNumString(String recordNumber) {
        long resultNum = 0;
        int length = recordNumber.length();
        for(int i = 0; i < length; i++) {
            if (Character.isDigit(recordNumber.charAt(i))) {
                resultNum = Long.valueOf(recordNumber.substring(i));
                break;
            }
        }
        return resultNum;
    }

    public String validateNotNullValidation(Object source, String[] fieldNames) throws Exception {
        StringBuilder errorMessage = new StringBuilder(1024);
        List<Method> methods = Arrays.stream(source.getClass().getMethods()).toList();
        Map<String, Method> mapSourcePropToGetterMethod = PropertyUtil.getPropertyToMethodMap(fieldNames, methods,
                "get");
        for(String fieldName : fieldNames) {
            Object fieldValue = mapSourcePropToGetterMethod.get(fieldName).invoke(source);
            if(fieldValue == null || (fieldValue instanceof String && "".equals(fieldValue))) {
                errorMessage.append(fieldName + " is Null Or Empty \n");
            }
        }
        return errorMessage.toString();
    }


    public List<String> getViewAllowedTypeList(String keyForModuleType) {
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        return allowDenyMap.get(keyForModuleType);
    }

    public boolean isSupplierRestricted() {
        return !isNull(userInfo.getSuppliers()) && userInfo.getSuppliers().size() > 0;
    }

    public String getCommaSeparatedStringFromObjectList(List <Object> objList) {
        String result = "";
        if (!isNull(objList) && !objList.isEmpty()) {
            for(Object obj: objList) {
                if (result.length() > 0) {
                    result = result.concat(", ");
                }
                result = result.concat(obj.toString());
            }
        }
        return result;
    }

    public String prepareLoginPayloadJsonString(String username, String password) {
        ObjectMapper mapper = new ObjectMapper();
        ObjectNode payloadJson = mapper.createObjectNode();
        ObjectNode authentication = mapper.createObjectNode();
        authentication.put("username", username);
        authentication.put("password", password);
        payloadJson.set("authentication", authentication);
        return payloadJson.toString();
    }
    
    public String getBasicAuthenticationHeader(String username, String password) {
        String valueToEncode = username + ":" + password;
        return "Basic " + Base64.getEncoder().encodeToString(valueToEncode.getBytes());
    }

    public String getServerName() throws Exception {
        return InetAddress.getLocalHost().getHostName();
    }

    public boolean canRunScheduler(List<String> businessUnitList) {
        String serverName = "";
        try {
            serverName = getServerName();
            logger.debug("canRunScheduler, ServerName: " + serverName);
        } catch (Exception ex) {
            logger.error("Could not parse server Name", ex);
            return false;
        }
        return canRunScheduler(businessUnitList, serverName);
    }
    public boolean canRunScheduler(List<String> businessUnitList, String serverName) {
        if(businessUnitList.isEmpty()) {
            logger.debug("canRunScheduler, businessUnitList.isEmpty()");
            return false;
        }
        return utilDAO.canRunSchedulerServices(serverName, businessUnitList);
    }

    public boolean checkWhetherAllowedToRunSchedulerForConFormat(List<ConditionalFormat> conditionalFormatList)  throws Exception{
        Set<String> businessUnitList = new HashSet<>();
        for (ConditionalFormat conditionalFormat : conditionalFormatList) {
            businessUnitList.addAll(getBusinessUnitList(conditionalFormat.getOwnerId()));
        }
        if (canRunScheduler(new ArrayList<>(businessUnitList))) {
            return true;
        }
        return false;
    }

    public List<String> getBusinessUnitList(String ownerId) throws Exception {
        List<String> businessUnitList;
        businessUnitList = businessUnitDAO.getUserAllowedBU(ownerId).stream().distinct().collect(Collectors.toList());
        return businessUnitList;
    }

    public boolean isDuplicateBasedOnPk(long existingRecordPk, long newRecordPk) {
        //When user tries to update code of a relation with a code which is already available in another relation,
        // then application should show duplicate warning message. 
        //For this reason, when updating code of an existing relation
        // we need to check if there is another relation with the same code but different primary key. 
        //Otherwise application will throw ConstraintViolationException.
        return existingRecordPk != newRecordPk;
    }

    public void specialHandling(QueryOptionsDTO qOptions) throws Throwable {
        int critIdx = -1;
        int specIdx = -1;
        List<String> criteria = qOptions.getCriteria();
        for (String crit : criteria) {
            critIdx++;
            if (!crit.contains("SHAND_")) {
                continue;
            }
            specIdx++;
            QuerySpecificDTO curr = qOptions.getSpecialRequests().get(specIdx);
            StringBuilder sql = new StringBuilder(256);
            if (!curr.isFirst()) {
                sql.append(curr.getRelation());
                sql.append(" ");
            }
            switch (crit) {
                case "SHAND_INSTRUCTION_MEMO":
                    if ("WHICH_IS_NOT_BLANK".equals(curr.getOp().getDisplayKey())) {
                        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                            sql.append("SN_MEMO_TEXT.MEMO_TEXT IS NOT NULL AND dbms_lob.getlength(SN_MEMO_TEXT.MEMO_TEXT) != 0 ");
                        } else {
                            sql.append("SN_MEMO_TEXT.MEMO_TEXT IS NOT NULL AND SN_MEMO_TEXT.MEMO_TEXT != '' ");
                        }
                    } else if ("WHICH_IS_BLANK".equals(curr.getOp().getDisplayKey())) {
                        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                            sql.append("SN_MEMO_TEXT.MEMO_TEXT IS NULL OR dbms_lob.getlength(SN_MEMO_TEXT.MEMO_TEXT) = 0 ");
                        } else {
                            sql.append("SN_MEMO_TEXT.MEMO_TEXT IS NULL OR SN_MEMO_TEXT.MEMO_TEXT = '' ");
                        }
                    } else {
                        sql.append("SN_MEMO_TEXT.MEMO_TEXT LIKE " + StringHelper.stringToSQLString("%" + curr.getValues().get(0).toString() + "%"));
                    }
                    criteria.set(critIdx, sql.toString());
                    break;
                default:
                    logger.error("Unknown special handling request: " + crit);
                    if ("AND".equals(curr.getRelation())) {
                        sql.append("(1 = 1)"); // don't cause AND to fail
                    } else {
                        sql.append("(1 <> 1)"); // don't cause OR to succeed
                    }
                    criteria.set(critIdx, sql.toString());
                    break;
            }
        }
        if (specIdx > -1) {
            specialHandlingJoins(qOptions);
        }

    }

    public void specialHandlingJoins(QueryOptionsDTO qOptions) {
        List<String> joins = qOptions.getJoins();
        List<QuerySpecificDTO> specs = qOptions.getSpecialRequests();

        for (QuerySpecificDTO entry : specs) {

            switch (entry.getName()) {
                case "SHAND_INSTRUCTION_MEMO":
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN SN_SPEC_INSTRUCTIONS_EXT ")) {
                        String join = "LEFT JOIN SN_SPEC_INSTRUCTIONS_EXT ON SN_SPEC_INSTRUCTIONS_EXT.PLAN_NUMBER = G_MANUFACTURING_PLAN.PLAN_NUMBER AND SN_SPEC_INSTRUCTIONS_EXT.BUSINESS_UNIT = G_MANUFACTURING_PLAN.BUSINESS_UNIT AND SN_SPEC_INSTRUCTIONS_EXT.PLAN_REVISION = G_MANUFACTURING_PLAN.PLAN_REVISION\n";
                        joins.add(join);
                    }
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN SN_SPEC_INSTRUCTIONS ")) {
                        String join = "LEFT JOIN SN_SPEC_INSTRUCTIONS ON SN_SPEC_INSTRUCTIONS.SN_SPEC_INSTRUCTIONS_PK = SN_SPEC_INSTRUCTIONS_EXT.SN_SPEC_INSTRUCTIONS_PK AND SN_SPEC_INSTRUCTIONS.R_STATUS = 'A'\n";
                        joins.add(join);
                    }
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "SN_MEMO_TEXT ")) {
                        String join = "LEFT JOIN SN_MEMO_TEXT ON SN_MEMO_TEXT.BUSINESS_UNIT = SN_SPEC_INSTRUCTIONS.BUSINESS_UNIT AND SN_MEMO_TEXT.MTSN = SN_SPEC_INSTRUCTIONS.SPEC_INST_MTSN  \n";
                        joins.add(join);
                    }
                    break;
                default:
                    break;
            }
        }
    }
    
    public int nullComparison(Comparable o1, Comparable o2) {
        if (isNull(o1)) {
            if (isNull(o2)) {
                return 0;
            } else {
                return 1;
            }
        } else {
            if (isNull(o2)) {
                return -1;
            } else {
                return o1.compareTo(o2);
            }
        }
    }

    public BigDecimal setDefaultAqlIfNull(String planCode, BigDecimal aql, BigDecimal aqlDflt) {
        if (!"%".equals(planCode) && !"F".equals(planCode) && isNull(aql)) {
            if (!isNull(aqlDflt)) {
                return aqlDflt;
            } else {
                return BigDecimal.valueOf(0);
            }
        }
        return aql;
    }
}
