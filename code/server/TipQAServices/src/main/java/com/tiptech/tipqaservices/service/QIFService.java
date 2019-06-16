// LINT_TAG E245531E6CC399BF06CED84E6178EE93500845442EB4EC84360AA60BCE2FB482
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.dto.QIFCriteriaDataDTO;
import com.tiptech.tipqadatamodel.dto.QIFStatisticalDataDTO;
import com.tiptech.tipqaservices.dto.SerialDTO;
import java.util.ArrayList;
import java.util.List;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.Node;
import org.w3c.dom.NodeList;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

/**
 *
 * @author mwi
 */

@Service(value = "QIFService")
@Scope("singleton")
public class QIFService {
    
    public GItemMaster getQIFPartInfo(Document doc){
        GItemMaster response =  new GItemMaster();
        String partNumber = "";
        String partRevision = "";
        
        NodeList productNodeList = doc.getElementsByTagName("Product");  
        for (int temp = 0; temp < productNodeList.getLength(); temp++) {
            Node productNode = productNodeList.item(temp);
                          
            NodeList productChildrenNodeList = productNode.getChildNodes();
            for (int productChild = 0; productChild < productChildrenNodeList.getLength(); productChild++) {
                Node productChildNode = productChildrenNodeList.item(productChild);
                if ("PartSet".equals(productChildNode.getNodeName())) {
                    NodeList partSetNodeList = productChildNode.getChildNodes();
                    for (int partSetChild = 0; partSetChild < partSetNodeList.getLength(); partSetChild++) {
                        Node partSetChildNode = partSetNodeList.item(partSetChild);
                        if ("Part".equals(partSetChildNode.getNodeName())) {
                            Node partNode = partSetChildNode;
                            if (partNode.getNodeType() == Node.ELEMENT_NODE) {
                                Element partData = (Element) partNode;
                                if (partData.getElementsByTagName("ModelNumber").getLength() > 0 &&
                                        partData.getElementsByTagName("ModelNumber").item(0).getTextContent() != null ) {
                                    partNumber = partData.getElementsByTagName("ModelNumber").item(0).getTextContent();
                                }
                                if (partData.getElementsByTagName("Vesrion").getLength() > 0 &&
                                        partData.getElementsByTagName("Version").item(0).getTextContent() != null ) {
                                    partRevision = partData.getElementsByTagName("Version").item(0).getTextContent();
                                }
                            }
                        }
                    }                        
                }
            }
        }
        
        response.setPartNumber(partNumber);
        response.setPartRevision(partRevision);
        
        return response;
    }
    
    public List<SerialDTO> getQIFSerialNumbers(Document doc){
        List<SerialDTO> serialDTOList = new ArrayList<>();
        
        NodeList measurementResultsNodeList = doc.getElementsByTagName("MeasurementsResults");  
        for (int temp = 0; temp < measurementResultsNodeList.getLength(); temp++) {
            Node measurementResultsNode = measurementResultsNodeList.item(temp);
                          
            NodeList measurementChildrenNodeList = measurementResultsNode.getChildNodes();
            for (int measurementChild = 0; measurementChild < measurementChildrenNodeList.getLength(); measurementChild++) {
                Node measurementChildNode = measurementChildrenNodeList.item(measurementChild);
                if ("ActualComponentSets".equals(measurementChildNode.getNodeName())) {
                    NodeList actualComponentSetNodeList = measurementChildNode.getChildNodes();
                    for (int actualComponentSetChild = 0; actualComponentSetChild < actualComponentSetNodeList.getLength(); actualComponentSetChild++) {
                        Node actualComponentSetChildNode = actualComponentSetNodeList.item(actualComponentSetChild);
                        if ("ActualComponentSet".equals(actualComponentSetChildNode.getNodeName())) {
                            NodeList componentSetNodeList = actualComponentSetChildNode.getChildNodes();
                            for (int componentSetChild = 0; componentSetChild < componentSetNodeList.getLength(); componentSetChild++) {
                                Node componentSetChildNode = componentSetNodeList.item(componentSetChild);
                                if ("ActualComponent".equals(componentSetChildNode.getNodeName())) {
                                    Node actualComponentNode = actualComponentSetChildNode;
                                    if (actualComponentNode.getNodeType() == Node.ELEMENT_NODE) {
                                        Element actualComponentData = (Element) actualComponentNode;
                                        if (actualComponentData.getElementsByTagName("SerialNumber").getLength() > 0 &&
                                                actualComponentData.getElementsByTagName("SerialNumber").item(0).getTextContent() != null ) {
                                            SerialDTO serialData = new SerialDTO();
                                            serialData.setSerialNum(actualComponentData.getElementsByTagName("SerialNumber").item(0).getTextContent());
                                            serialDTOList.add(serialData);
                                        }
                                    }
                                }
                            }
                        }
                    }                        
                }
            }
        }
        
        return serialDTOList;
    }
    
    public QIFStatisticalDataDTO getQIFStatisticalData(Document doc) {
        
        QIFStatisticalDataDTO statisticalData = new QIFStatisticalDataDTO();
        
        NodeList statisticsNodeList = doc.getElementsByTagName("Statistics");  
            
        for (int temp = 0; temp < statisticsNodeList.getLength(); temp++) {
            Node statNode = statisticsNodeList.item(temp);
                            
            NodeList statChildrenNodeList = statNode.getChildNodes();
            for (int statChild = 0; statChild < statChildrenNodeList.getLength(); statChild++) {
                Node statChildNode = statChildrenNodeList.item(statChild);
                if ("StatisticalStudiesResults".equals(statChildNode.getNodeName())) {
                    NodeList statResultsNodeList = statChildNode.getChildNodes();
                    for (int statResults = 0; statResults < statResultsNodeList.getLength(); statResults++) {
                        Node statResultsNode = statResultsNodeList.item(statResults); 
                        if ("FirstArticleStudyResults".equals(statResultsNode.getNodeName())) {
                            NodeList firstArticleNodeList = statResultsNode.getChildNodes();
                            for (int firstArticleResults = 0; firstArticleResults < firstArticleNodeList.getLength(); firstArticleResults++) {
                                Node firstArticleNode = firstArticleNodeList.item(firstArticleResults);
                                if ("InspectionTraceability".equals(firstArticleNode.getNodeName())) {
                                    Node inspectionTraceabiltyNode = firstArticleNode;
                                    if (inspectionTraceabiltyNode.getNodeType() == Node.ELEMENT_NODE) {
                                        Element inspectionTraceability = (Element) inspectionTraceabiltyNode; 
                                        if (inspectionTraceability.getElementsByTagName("InspectionStart").getLength() > 0 &&
                                                inspectionTraceability.getElementsByTagName("InspectionStart").item(0).getTextContent() != null ) {
                                            statisticalData.setInspectionStart(inspectionTraceability.getElementsByTagName("InspectionStart").item(0).getTextContent());
                                        }
                                    }
                                    NodeList inspectionTraceNodeList = inspectionTraceabiltyNode.getChildNodes();
                                    for (int inspectionTrace = 0; inspectionTrace < inspectionTraceNodeList.getLength(); inspectionTrace++) {
                                        Node inspectionTraceNode = inspectionTraceNodeList.item(inspectionTrace);
                                        if ("CustomerOrganization".equals(inspectionTraceNode.getNodeName())) {
                                            Node customerOrganizationNode = inspectionTraceNode;
                                            if (customerOrganizationNode.getNodeType() == Node.ELEMENT_NODE) {
                                                Element customerOrganization = (Element) customerOrganizationNode;
                                                if (customerOrganization.getElementsByTagName("CustomerNumber").getLength() > 0 &&
                                                        customerOrganization.getElementsByTagName("CustomerNumber").item(0).getTextContent() != null ) {
                                                    statisticalData.setCustomerNumber(customerOrganization.getElementsByTagName("CustomerNumber").item(0).getTextContent());
                                                }
                                            }
                                        }                                            
                                    }
                                }                                   
                            }
                        } 
                    }
                }
            }
        }
        
        return statisticalData;
    }
    
    public List<QIFCriteriaDataDTO> getQIFCriteriaData(Document doc) {
        List<QIFCriteriaDataDTO> qifCriteriaDataDTOList = new ArrayList<>();
        
        QIFCriteriaDataDTO qifCriteriaDataDTO = null;
        
        NodeList characteristicsNodeList = doc.getElementsByTagName("Characteristics");
        Node characteristicDefinitionsNode = null;
        Node characteristicNominalsNode = null;
        Node characteristicItemsNode = null;
        String characteristicNominalId = null;
        String characteristicDefinitionId = null;
                
        for (int temp = 0; temp < characteristicsNodeList.getLength(); temp++) {
            Node characteristicsNode = characteristicsNodeList.item(temp);
            
            NodeList characteristicsChildNodeList = characteristicsNode.getChildNodes();
            for (int characteristicChild = 0; characteristicChild < characteristicsChildNodeList.getLength(); characteristicChild++) {
                Node characteristicsChildNode = characteristicsChildNodeList.item(characteristicChild);
                if ("CharacteristicDefinitions".equals(characteristicsChildNode.getNodeName())) {
                    characteristicDefinitionsNode = characteristicsChildNode;                
                }
                if ("CharacteristicNominals".equals(characteristicsChildNode.getNodeName())) {
                    characteristicNominalsNode = characteristicsChildNode;
                }
                if ("CharacteristicItems".equals(characteristicsChildNode.getNodeName())) {
                    characteristicItemsNode = characteristicsChildNode;
                }
            }
        }
        
        if (characteristicItemsNode != null) {
            NodeList characteristicItemNodeList = characteristicItemsNode.getChildNodes();
            for (int itemChild = 0; itemChild < characteristicItemNodeList.getLength(); itemChild++) {
                Node itemChildNode = characteristicItemNodeList.item(itemChild);
                if ("LinearCoordinateCharacteristicItem".equals(itemChildNode.getNodeName()) && itemChildNode.getNodeType() == Node.ELEMENT_NODE) {
                    Element itemChildNodeData = (Element) itemChildNode;
                    qifCriteriaDataDTO = null;
                    if ( itemChildNodeData.getElementsByTagName("Name").getLength() > 0 &&
                            itemChildNodeData.getElementsByTagName("Name").item(0).getTextContent() != null ) {
                        qifCriteriaDataDTO = new QIFCriteriaDataDTO();
                        qifCriteriaDataDTO.setCritCode(itemChildNodeData.getElementsByTagName("Name").item(0).getTextContent());
                    }
                    if ( qifCriteriaDataDTO != null ) {
                        if ( itemChildNodeData.getElementsByTagName("Description").getLength() > 0 &&
                                itemChildNodeData.getElementsByTagName("Description").item(0).getTextContent() != null ) {
                            qifCriteriaDataDTO.setCritDesc(itemChildNodeData.getElementsByTagName("Description").item(0).getTextContent());
                        }
                        if ( itemChildNodeData.getElementsByTagName("CharacteristicNominalId").getLength() > 0 &&
                                itemChildNodeData.getElementsByTagName("CharacteristicNominalId").item(0).getTextContent() != null ) {
                            characteristicNominalId =  itemChildNodeData.getElementsByTagName("CharacteristicNominalId").item(0).getTextContent();
                        }
                           
                        if ( characteristicNominalId != null && characteristicNominalsNode != null) {
                            NodeList characteristicNominalsNodeList = characteristicNominalsNode.getChildNodes();
                            for ( int nominalChild = 0; nominalChild < characteristicNominalsNodeList.getLength(); nominalChild++) {
                                Node nominalChildNode = characteristicNominalsNodeList.item(nominalChild);
                                if (nominalChildNode.getNodeType() == Node.ELEMENT_NODE) {
                                    Element nominalChildNodeData = (Element) nominalChildNode;
                                    if (nominalChildNodeData.hasAttribute("id") &&
                                            nominalChildNodeData.getAttribute("id").equals(characteristicNominalId)) {
                                        if ( nominalChildNodeData.getElementsByTagName("TargetValue").getLength() > 0 &&
                                                nominalChildNodeData.getElementsByTagName("TargetValue").item(0).getTextContent() != null) {
                                            qifCriteriaDataDTO.setTarget(nominalChildNodeData.getElementsByTagName("TargetValue").item(0).getTextContent());
                                        }
                                        if ( nominalChildNodeData.getElementsByTagName("CharacteristicDefinitionId").getLength() > 0 &&
                                                nominalChildNodeData.getElementsByTagName("CharacteristicDefinitionId").item(0).getTextContent() != null ) {
                                            characteristicDefinitionId =  nominalChildNodeData.getElementsByTagName("CharacteristicDefinitionId").item(0).getTextContent();
                                        }
                                            
                                        if ( characteristicDefinitionId != null && characteristicDefinitionsNode != null) {
                                            NodeList characteristicDefinitionsNodeList = characteristicDefinitionsNode.getChildNodes();
                                            for ( int definitionChild = 0; definitionChild < characteristicDefinitionsNodeList.getLength(); definitionChild++) {
                                                Node definitionChildNode = characteristicDefinitionsNodeList.item(definitionChild);
                                                if (definitionChildNode.getNodeType() == Node.ELEMENT_NODE) {
                                                    Element definitionChildNodeData = (Element) definitionChildNode;
                                                    if (definitionChildNodeData.hasAttribute("id") &&
                                                            definitionChildNodeData.getAttribute("id").equals(characteristicDefinitionId) ) {
                                                        NodeList definitionChildNodeList = definitionChildNodeData.getChildNodes();
                                                        for (int child = 0; child < definitionChildNodeList.getLength(); child++) {
                                                            Node childNode = definitionChildNodeList.item(child);
                                                            if ("Tolerance".equals(childNode.getNodeName())) {
                                                                qifCriteriaDataDTO.setMeasurementReq("T");
                                                                qifCriteriaDataDTO.setMeasurementType("V");
                                                                qifCriteriaDataDTO.setToleranceType("B");
                                                                if (childNode.getNodeType() == Node.ELEMENT_NODE) {
                                                                    Element childNodeData = (Element) childNode;
                                                                    if ( childNodeData.getElementsByTagName("MinValue").getLength() > 0 &&
                                                                            childNodeData.getElementsByTagName("MinValue").item(0).getTextContent() != null ) {
                                                                        qifCriteriaDataDTO.setSpecMin(childNodeData.getElementsByTagName("MinValue").item(0).getTextContent());
                                                                    }
                                                                    if ( childNodeData.getElementsByTagName("MaxValue").getLength() > 0 &&
                                                                            childNodeData.getElementsByTagName("MaxValue").item(0).getTextContent() != null ) {
                                                                        qifCriteriaDataDTO.setSpecMax(childNodeData.getElementsByTagName("MaxValue").item(0).getTextContent());
                                                                    }
                                                                }                            
                                                            }
                                                        }
                                                        break;
                                                    }
                                                }
                                            }
                                        }
                                        characteristicNominalId = null; 
                                        characteristicDefinitionId = null;
                                        break;
                                    }
                                }
                            }
                        }
                        if ( isNullorEmpty(qifCriteriaDataDTO.getMeasurementReq()) ){
                            qifCriteriaDataDTO.setMeasurementReq("F");
                        }
                        if ( isNullorEmpty(qifCriteriaDataDTO.getMeasurementType()) ){
                            qifCriteriaDataDTO.setMeasurementType("A");
                        }
                        if ( isNullorEmpty(qifCriteriaDataDTO.getToleranceType()) ){
                            qifCriteriaDataDTO.setToleranceType("T");
                        }
                        qifCriteriaDataDTOList.add(qifCriteriaDataDTO);
                    }
                }
            }
        }        
        
        return qifCriteriaDataDTOList;
    }
    
    
    
}
