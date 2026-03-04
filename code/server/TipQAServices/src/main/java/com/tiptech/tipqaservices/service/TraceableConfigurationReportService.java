// LINT_TAG A7DA07BF6AEB75E0F5709840D5DBDBA0C2C6C7E07DB5D58589B59D7B414C49AA
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GSerialAssignDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.SnDevHistRptDAO;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.SnDevHistRpt;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.dto.ConfigHistReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalRequestDTO;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalResponseDTO;
import com.tiptech.tipqadatamodel.dto.TraceableIndenturedTreeView;
import com.tiptech.tipqadatamodel.dto.TraceableIndenturedViewRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.fill.JRFileVirtualizer;
import net.sf.jasperreports.engine.JRParameter;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import javax.imageio.ImageIO;
import jakarta.servlet.ServletContext;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service(value = "TraceableConfigurationReportService")
@Scope("singleton")
public class TraceableConfigurationReportService {
    final static Logger logger = LogManager.getLogger(NonconformanceReportService.class);

    @Autowired
    private ServletContext context;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private ReportService reportService;

    @Autowired
    private DeviceApprovalService deviceApprovalService;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private TraceableConfigurationListService traceableConfigurationListService;

    @Autowired
    private SnDevHistRptDAO snDevHistRptDAO;

    @Autowired
    private MemoService memoService;

    @Autowired
    private GSerialAssignDAO gSerialAssignDAO;

    private static long orderOfPrint;
    private static long maxLevel;
    public ReportResponseDTO generateConfigurationOrHistoryReport(ConfigHistReportRequestDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = null;

        if("configManagement".equals(request.getReportType())) {
            response = fillConfigReport(request);
        } else {
            response = fillHistoryReport(request);
        }

        return response;
    }

    public ReportResponseDTO fillConfigReport(ConfigHistReportRequestDTO request) throws Exception {

        if(request.getLimitNoOfLvls() != null && request.getLimitNoOfLvls()) {
            maxLevel = Math.max(request.getLevelLimit(),1L);
        } else {
            maxLevel = 10000000000L;
        }
        List<SnUpperLevel> upperLevelList = itemDAO.getSnUpperLevel(request);
        TraceableIndenturedViewRequestDTO reqForTree = new TraceableIndenturedViewRequestDTO();
        reqForTree.setBusinessUnit(request.getBusinessUnit());
        StringBuilder reportString = new StringBuilder();
        for(SnUpperLevel upperLevel : upperLevelList) {
            List<TraceableIndenturedTreeView> receiveTree = traceableConfigurationListService.getTraceableIndenturedView(reqForTree, upperLevel).getTraceableIndenturedTreeView();
            makeTreeConnection(receiveTree);
            Collections.sort(receiveTree);
            if(request.getIncludePartDesc() != null && request.getIncludePartDesc()) {
                populatePartDescForUpperLevel(receiveTree.get(0));
            }
            if(request.getIncludeCustomSerialNum() != null && request.getIncludeCustomSerialNum()) {
                includeCustSerialNum(receiveTree);
            }
            convertIntoReportString(receiveTree, request, reportString);
        }

        return processReport(request, reportString.toString());
    }

    private void convertIntoReportString(List<TraceableIndenturedTreeView> receivedTree, ConfigHistReportRequestDTO req, StringBuilder convertedString) throws Exception {
        for(TraceableIndenturedTreeView currentNode : receivedTree) {
            if(currentNode.getDepth() >= maxLevel) {
                continue;
            }
            if(!"NONCONFORM".equals(currentNode.getSerialNumber())) {
                addIndentation(currentNode.getDepth(), "byLevel".equals(req.getReportOptionConfig()) ? 2L : 1L, convertedString);
                addAttributes(currentNode, req, convertedString);
                if(req.getIncludeComments() != null && req.getIncludeComments() && !StringHelper.isNullorEmpty(currentNode.getBuildComment())) {
                    convertedString.append("\n\n");
                    addIndentation(currentNode.getDepth(), 4L, convertedString);
                    convertedString.append("Comments:\n");
                    addIndentation(currentNode.getDepth(), 4L, convertedString);
                    convertedString.append("        ");
                    convertedString.append(currentNode.getBuildComment());
                }
                convertedString.append(("\n\n"));
            } else if( "NONCONFORM".equals(currentNode.getSerialNumber()) && (req.getIncludeNcs() != null && req.getIncludeNcs())) {
                addIndentation(currentNode.getDepth(), 3L, convertedString);
                addAttributesForNcs(currentNode, convertedString);
                convertedString.append("\n\n");
            }
        }
    }

    private void populatePartDescForUpperLevel(TraceableIndenturedTreeView upperLevelData) {
        if(!StringHelper.isNullorEmpty(upperLevelData.getPartNumber())) {
            GItemMaster gItemMaster = itemDAO.getItemMaster(upperLevelData.getPartNumber(), upperLevelData.getBusinessUnit());
            if(gItemMaster != null && !StringHelper.isNullorEmpty(gItemMaster.getPartDesc())) {
                upperLevelData.setPartDesc(gItemMaster.getPartDesc());
            }
        }
    }


    private DeviceApprovalRequestDTO copyValuesForDeviceApproval(ConfigHistReportRequestDTO req) {
        DeviceApprovalRequestDTO res = new DeviceApprovalRequestDTO();
        BeanUtils.copyProperties( req, res );
        res.setCheckException(!"byHistory".equals(req.getReportOptionDevice()));
        res.setUseDeviceHistoryRecordsOnly("byHistory".equals(req.getReportOptionDevice()));
        res.setOrderNum(req.getWorkOrder());
        res.setPrintPartDesc(req.getIncludePartDesc() != null && req.getIncludePartDesc());
        return res;
    }

    void createParentChildRelation(Long parent, Map<Long, List<TraceableIndenturedTreeView>> treeChildList, long depth) {
        if(parent < 0) {
            parent = parent * -1L;
        }
        if(treeChildList.containsKey(parent)) {
            for (TraceableIndenturedTreeView currNode : treeChildList.get(parent)) {
                currNode.setDepth(depth);
                orderOfPrint++;
                currNode.setOrderOfPrint(orderOfPrint);
                createParentChildRelation(currNode.getKeyId(), treeChildList, depth + 1L);
            }
        }
    }

    private void makeTreeConnection(List<TraceableIndenturedTreeView> receivedTree) {
        Map<Long, List<TraceableIndenturedTreeView>> treeChildList = new HashMap<>();
        long currentDepth = 0;
        orderOfPrint = 0;
        for(TraceableIndenturedTreeView currNode : receivedTree) {
            Long parent = currNode.getParentId();
            if(!treeChildList.containsKey(parent)){
                treeChildList.put(parent, new ArrayList<>());
            }
            treeChildList.get(parent).add(currNode);
        }

        if(treeChildList.containsKey(0L)) {
            for (TraceableIndenturedTreeView currNode : treeChildList.get(0L)) {
                currNode.setDepth(currentDepth);
                orderOfPrint++;
                currNode.setOrderOfPrint(orderOfPrint);
                createParentChildRelation(currNode.getKeyId(), treeChildList, currentDepth + 1);
            }
        }
    }

    private void addIndentation(long level, long type, StringBuilder addIndent) {
        if(level == 0L && type != 2L){
            return;
        }
        if(type == 1L) {
            addIndent.append(" ");
            while(level > 0){
                addIndent.append("|   ");
                level--;
            }
            addIndent.append("|-->");
            return;
        }
        if(type == 2L) {
            addIndent.append("level");
            addIndent.append(level);
            addIndent.append(":");
            return;
        }
        if(type == 3L) {
            addIndent.append(" ");
            while(level > 0){
                addIndent.append("|   ");
                level--;
            }
            addIndent.append("|   ");
            return;
        }
        if(type == 4L) {
            addIndent.append(" ");
            while(level > 0){
                addIndent.append("    ");
                level--;
            }
            addIndent.append("    ");
        }
    }

    private void addAttributesForNcs(TraceableIndenturedTreeView cuurentNode, StringBuilder attributeValues) {
        attributeValues.append(" NC#");
        if(!StringHelper.isNullorEmpty(cuurentNode.getNcnumber())) {
            attributeValues.append(cuurentNode.getNcnumber());
        }
        attributeValues.append(" Status: ");
        if(!StringHelper.isNullorEmpty(cuurentNode.getNcStatus())) {
            attributeValues.append(cuurentNode.getNcStatus());
        }
        attributeValues.append(" Resp: ");
        if(!StringHelper.isNullorEmpty(cuurentNode.getResp())) {
            attributeValues.append(cuurentNode.getResp());
        }

    }

    private void addAttributes(TraceableIndenturedTreeView cuurentNode, ConfigHistReportRequestDTO req, StringBuilder attributeValues) {
        if(!"byTrace".equals(req.getReportOptionConfig())) {
            attributeValues.append(" SN: ");
            if (!StringHelper.isNullorEmpty(cuurentNode.getSerialNumber())) {
                attributeValues.append(cuurentNode.getSerialNumber());
            }
        }

        attributeValues.append(" PN: ");
        if(!StringHelper.isNullorEmpty(cuurentNode.getPartNumber())) {
            attributeValues.append(cuurentNode.getPartNumber());
        }

        attributeValues.append(" Design Rev: ");
        if(!StringHelper.isNullorEmpty(cuurentNode.getLlDesignRevision())) {
            attributeValues.append(cuurentNode.getLlDesignRevision());
        }

        attributeValues.append(" Build Rev: ");
        if(!StringHelper.isNullorEmpty(cuurentNode.getUlPartRev())) {
            attributeValues.append(cuurentNode.getUlPartRev());
        }

        //attributeValues.append(" Drawing Rev: ");

        attributeValues.append(" Cust Code: ");
        if(!StringHelper.isNullorEmpty(cuurentNode.getLlCustCode())) {
            attributeValues.append(cuurentNode.getLlCustCode());
        }

        attributeValues.append(" Reference Designator: ");
        if(!StringHelper.isNullorEmpty(cuurentNode.getLlRefDesignator())) {
            attributeValues.append(cuurentNode.getLlRefDesignator());
        }

        if(cuurentNode.getIsConfigComplete() != null) {
            attributeValues.append(" Configuration Complete: ");
            attributeValues.append(cuurentNode.getIsConfigComplete());
        }

        if(req.getIncludePartDesc() != null && req.getIncludePartDesc()) {
            attributeValues.append(" Part Desc: ");
            if(!StringHelper.isNullorEmpty(cuurentNode.getPartDesc())){
                attributeValues.append(cuurentNode.getPartDesc());
            }
        }

        if(!"byTrace".equals(req.getReportOptionConfig()) && ("T".equals(cuurentNode.getTraceBySerialNumber()))) {
            attributeValues.append(" Serial Number: ");
            if (!StringHelper.isNullorEmpty(cuurentNode.getSerialNumber())) {
                attributeValues.append(cuurentNode.getSerialNumber());
            }
        }

        if("byTrace".equals(req.getReportOptionConfig()) || ("T".equals(cuurentNode.getTraceByLotCode()))) {
            attributeValues.append(" Lot Code: ");
            if(!StringHelper.isNullorEmpty(cuurentNode.getLotCode())) {
                attributeValues.append(cuurentNode.getLotCode());
            }
        }
        if("byTrace".equals(req.getReportOptionConfig()) || ("T".equals(cuurentNode.getTraceByDateCode()))) {
            attributeValues.append(" Date Code: ");
            if(!StringHelper.isNullorEmpty(cuurentNode.getDateCode())) {
                attributeValues.append(cuurentNode.getDateCode());
            }
        }
        if("byTrace".equals(req.getReportOptionConfig()) || ("T".equals(cuurentNode.getTraceByHeatCode()))) {
            attributeValues.append(" Heat Code: ");
            if(!StringHelper.isNullorEmpty(cuurentNode.getHeatCode())) {
                attributeValues.append(cuurentNode.getHeatCode());
            }
        }
        if("byTrace".equals(req.getReportOptionConfig()) || ("T".equals(cuurentNode.getTraceByTraceCode()))) {
            attributeValues.append(" Trace Code: ");
            if(!StringHelper.isNullorEmpty(cuurentNode.getTraceCode())) {
                attributeValues.append(cuurentNode.getTraceCode());
            }
        }

        if( !StringHelper.isNullorEmpty(cuurentNode.getCustSerialNumber())) {
            attributeValues.append(" Cust Serial Num: ");
            attributeValues.append(cuurentNode.getCustSerialNumber());
        }
    }


    private void includeCustSerialNum(List<TraceableIndenturedTreeView> treeListOfUpperLowerData) {
        for(TraceableIndenturedTreeView currNode : treeListOfUpperLowerData) {
            if(!StringHelper.isNullorEmpty(currNode.getPartNumber()) && !StringHelper.isNullorEmpty(currNode.getSerialNumber())) {
                GSerialAssign serialAssign = gSerialAssignDAO.getGSerialAssignRecord(currNode.getSerialNumber(), currNode.getPartNumber(), currNode.getBusinessUnit());
                if(serialAssign !=null && !StringHelper.isNullorEmpty(serialAssign.getCustSerialNumber())) {
                    currNode.setCustSerialNumber(serialAssign.getCustSerialNumber());
                }
            }
        }
    }


    private String getReportHeader(ConfigHistReportRequestDTO req) {
        if("configManagement".equals(req.getReportType())) {
            if("byChain".equals(req.getReportOptionConfig())) {
                return "Configuration Management by Chain";
            }
            if("byLevel".equals(req.getReportOptionConfig())) {
                return "Configuration Management by Level";
            }
            return "Trace Item Configuration";
        }
        return "Device History Record Report";
    }

    String getMemoText(SnDevHistRpt currentReportSetup) {
        MemoRequestDTO req = new MemoRequestDTO();
        req.setMtsn(currentReportSetup.getPageFooterMtsn());
        req.setModuleType("SN");
        req.setBusinessUnit(currentReportSetup.getBusinessUnit());
        req.setrStatus("A");
        MemoResponseDTO resp = memoService.getMemoText(req, req.getBusinessUnit());
        return resp.getText();
    }

    private ReportResponseDTO processReport(ConfigHistReportRequestDTO request,String reportString ) throws Exception {
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"tcConfigHistReport" + File.separator + "tcConfigHistReport.jasper";

        Map parameters = new HashMap();

        parameters.put("reportHeader", getReportHeader(request));
        parameters.put("reportString", reportString);
        SnDevHistRpt currentReportSetup = null;
        if(!StringHelper.isNullorEmpty(request.getReportSetupType())) {
            currentReportSetup = snDevHistRptDAO.getSnProcessRptType(request.getReportSetupType(), request.getBusinessUnit());
        }
        if(currentReportSetup != null && !StringHelper.isNullorEmpty(currentReportSetup.getAddPageFooter())) {
            parameters.put("reportFooter", getMemoText(currentReportSetup));
        }

        byte dearr[] = userInfo.getReportHeaderImage();
        if(dearr != null){
            InputStream companyLogoStream = new ByteArrayInputStream(dearr);
            BufferedImage image = ImageIO.read(companyLogoStream);
            parameters.put("companyLogo", image);
            parameters.put("showGraphicHeader", (request.getIncludeImageHeader() != null && request.getIncludeImageHeader()) ? "T" : "F");
        }
        else {
            parameters.put("showGraphicHeader", "F");
        }

        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters,  new JREmptyDataSource());
            ReportResponseDTO response = new ReportResponseDTO();

            reportService.exportToPdf(jasperPrint, response, getReportHeader(request)+".pdf");
            return response;
        } finally {
            virtualizer.cleanup();
        }
    }

    public ReportResponseDTO fillHistoryReport(ConfigHistReportRequestDTO request) throws Exception {

        DeviceApprovalRequestDTO aRequest = copyValuesForDeviceApproval(request);
        DeviceApprovalResponseDTO res = deviceApprovalService.getDeviceApproval(aRequest);
        StringBuilder reportString = new StringBuilder();
        if(res.getResults().size() > 2) {
            for(int i = 2; i < res.getResults().size(); i++) {
                reportString.append( res.getResults().get(i));
                reportString.append("\n\n");
            }
        }
        return processReport(request, reportString.toString());
    }
}
