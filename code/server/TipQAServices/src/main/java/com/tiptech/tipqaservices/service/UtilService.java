// LINT_TAG 6CC32626E2F9DEAD3437B580379933CB87B6595AE5D157221A3260A14F0589AC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.dto.CurrentDateResponseDTO;
import com.tiptech.tipqadatamodel.dto.MemoTextForReportDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;

import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.URL;
import java.sql.SQLException;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Base64;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.apache.maven.shared.utils.StringUtils;

import javax.imageio.ImageIO;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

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
    
    public CurrentDateResponseDTO getCurrentDbDate() throws SQLException{
        CurrentDateResponseDTO response = new CurrentDateResponseDTO();
        response.setCurrentDate(dateUtils.getCurrentDBDate());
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
        if(isNullorEmpty(htmlText)) {
            return memoTextForReportDTOList;
        }

        String regexToFindImage = "<img .*?>";
        int startIndex = 0;
        Pattern pattern = Pattern.compile(regexToFindImage);
        Matcher matcher = pattern.matcher(htmlText);
        while (matcher.find()) {
            int imageStartIndex = matcher.start();
            int imageEndIndex = matcher.end();
            if(imageEndIndex > startIndex) {
                String text = htmlText.substring(startIndex, imageStartIndex);
                memoTextForReportDTOList.add(new MemoTextForReportDTO(text));
                startIndex = imageStartIndex;
            }
            try {
                BufferedImage image = getImageFromHtml(matcher.group());
                if(image != null) {
                    memoTextForReportDTOList.add(new MemoTextForReportDTO(image));
                }
            } catch (Exception ex) {
                System.out.println("Error generating image from HTML : "  + ex.getMessage());
                logger.error("Error generating image from HTML : " , ex);
            }
        }

        if(startIndex < htmlText.length() -1) {
            String text = htmlText.substring(startIndex);
            memoTextForReportDTOList.add(new MemoTextForReportDTO(text));
        }

        return memoTextForReportDTOList;
    }

    public BufferedImage getImageFromHtml(String htmlImageSource) throws IOException {
        BufferedImage image = null;
        String imageSrc = getImageSrcFromImageElement(htmlImageSource);
        if(htmlImageSource.contains("http")) {
            String url = imageSrc.replace(" ", "%20");
            InputStream imageStream = new URL(url).openStream();
            image = ImageIO.read(imageStream);
        } else if(htmlImageSource.contains("data:image")) {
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
}
