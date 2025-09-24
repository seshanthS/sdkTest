/**
 * Self SDK Live Demo Component
 * 
 * COMPLETE DEMO SCRIPT:
 * ====================
 * 
 * "Today I'll show you how the Self SDK enables secure, privacy-preserving 
 * document verification. We'll scan a real passport and demonstrate how you can 
 * verify identity without compromising personal data."
 * 
 * DEMO FLOW OVERVIEW:
 * ==================
 * Step 1: MRZ Scan - Extract data from the Machine Readable Zone of a passport/ID
 * Step 2: NFC Scan - Read encrypted data from the document's NFC chip  
 * Step 3: Document Validation - Verify the document's authenticity
 * Step 4: Proof Generation - Create privacy-preserving proofs (e.g., age verification)
 * 
 * PRESENTATION TALKING POINTS:
 * ============================
 * 
 * OPENING:
 * "The Self SDK solves the fundamental problem of digital identity verification.
 * Instead of sharing copies of your passport or ID, you can prove specific claims
 * about yourself (like being over 21) without revealing unnecessary personal data."
 * 
 * DURING MRZ SCAN:
 * "First, we scan the Machine Readable Zone - those two lines of text at the 
 * bottom of your passport. This gives us the basic info needed to unlock the 
 * secure NFC chip embedded in modern documents."
 * 
 * DURING NFC SCAN:
 * "Now we're reading the encrypted chip. This contains much richer data including
 * biometric information and cryptographic signatures from the issuing government.
 * The MRZ data acts as the key to decrypt this information."
 * 
 * DURING VALIDATION:
 * "The SDK cryptographically verifies this is a genuine, unmodified document
 * by checking digital signatures and certificate chains from the issuing country."
 * 
 * DURING PROOF GENERATION:
 * "Finally, instead of sharing the raw passport data, we generate a privacy-
 * preserving proof. In this example, we prove the person is over 18 without 
 * revealing their exact age or birth date. This proof can be verified by others
 * without accessing any personal information."
 * 
 * CLOSING:
 * "This enables a new paradigm for digital identity - prove what you need to prove,
 * nothing more. Perfect for age verification, nationality checks, or any scenario
 * where you need trusted identity verification with maximum privacy."
 * 
 * WHAT YOU'LL NEED FOR THE DEMO:
 * ==============================
 * - A modern passport or national ID card with NFC chip
 * - Device with NFC capability enabled  
 * - Good lighting for MRZ scanning
 * - Backup plan (screenshots/video) in case of technical issues
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { useSelfClient } from '@selfxyz/mobile-sdk-alpha';
import type { MRZInfo, ScanResult } from '@selfxyz/mobile-sdk-alpha';

export const SelfDemo: React.FC = () => {
  const client = useSelfClient();
  const [mrzInfo, setMrzInfo] = useState<MRZInfo | null>(null);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  /**
   * DEMO STEP 1: MRZ SCANNING
   * =========================
   * 
   * EXPLAIN TO AUDIENCE:
   * - MRZ = Machine Readable Zone (the two lines of text at bottom of passport)
   * - This extracts basic info like passport number, birth date, expiry date
   * - This data is needed to unlock the NFC chip in step 2
   * 
   * DEMO INSTRUCTIONS:
   * 1. Hold passport steady with MRZ clearly visible
   * 2. Ensure good lighting
   * 3. Keep document flat and in focus
   * 4. Scanner will automatically detect and read the MRZ
   */
  const handleMRZScan = async () => {
    try {
      setIsScanning(true);
      // Scan the Machine Readable Zone of the document
      const result = await client.scanDocument({
        mode: 'mrz',
      });
      setScanResult(result);
      if (result.mode === 'mrz' && result.mrzInfo) {
        setMrzInfo(result.mrzInfo);
        Alert.alert('Success', 'MRZ scanned successfully!');
      }
    } catch (error: any) {
      Alert.alert('Error', `MRZ scan failed: ${error?.message || 'Unknown error'}`);
    } finally {
      setIsScanning(false);
    }
  };

  /**
   * DEMO STEP 2: NFC SCANNING
   * =========================
   * 
   * EXPLAIN TO AUDIENCE:
   * - Uses MRZ data from step 1 as the "key" to unlock the NFC chip
   * - Reads encrypted biometric and document data from the chip
   * - This provides much richer data than MRZ alone
   * - Enables cryptographic verification of document authenticity
   * 
   * DEMO INSTRUCTIONS:
   * 1. Make sure NFC is enabled on device
   * 2. Place passport on back of phone (near NFC antenna)
   * 3. Keep steady - scanning takes 10-30 seconds
   * 4. You'll feel/hear vibration when chip is detected
   * 5. Don't move until scan completes
   */
  const handleNFCScan = async () => {
    if (!mrzInfo) {
      Alert.alert('Error', 'Please scan MRZ first to get passport details');
      return;
    }

    try {
      setIsScanning(true);
      // Use MRZ data to authenticate and read the NFC chip
      const result = await client.scanDocument({
        mode: 'nfc',
        passportNumber: mrzInfo.documentNumber,
        dateOfBirth: mrzInfo.dateOfBirth,
        dateOfExpiry: mrzInfo.dateOfExpiry,
      });
      setScanResult(result);
      Alert.alert('Success', 'NFC scan completed successfully!');
    } catch (error: any) {
      Alert.alert('Error', `NFC scan failed: ${error?.message || 'Unknown error'}`);
    } finally {
      setIsScanning(false);
    }
  };

  /**
   * DEMO STEP 3: DOCUMENT VALIDATION
   * ================================
   * 
   * EXPLAIN TO AUDIENCE:
   * - Cryptographically verifies the document is authentic and unmodified
   * - Checks digital signatures from the issuing country
   * - Validates certificate chains and revocation status
   * - Ensures the document hasn't been tampered with
   * 
   * DEMO NOTES:
   * - This happens automatically after NFC scan
   * - Results show various validation checks (signatures, certificates, etc.)
   * - A real document should pass all validation checks
   * - This is what enables trust in the document data
   */
  const handleValidateDocument = async () => {
    if (!scanResult || scanResult.mode !== 'nfc') {
      Alert.alert('Error', 'Please scan a document first');
      return;
    }

    try {
      // Perform cryptographic validation of the document
      const validationResult = await client.validateDocument({
        scan: scanResult,
      });
      Alert.alert('Validation Result', JSON.stringify(validationResult, null, 2));
    } catch (error: any) {
      Alert.alert('Error', `Validation failed: ${error?.message || 'Unknown error'}`);
    }
  };

  /**
   * DEMO STEP 4: PROOF GENERATION
   * =============================
   * 
   * EXPLAIN TO AUDIENCE:
   * - Creates privacy-preserving proofs without revealing raw data
   * - Example: Prove you're over 18 without revealing exact age or birthdate
   * - Uses zero-knowledge cryptography
   * - Proof can be verified by others without accessing personal data
   * 
   * THIS EXAMPLE:
   * - Generates an "age verification" proof for minimum age 18
   * - Only reveals true/false for age requirement, not actual age
   * - Could be used for age-restricted purchases, services, etc.
   * 
   * OTHER POSSIBLE PROOFS:
   * - Nationality verification
   * - Document expiry validation
   * - Custom attribute proofs
   */
  const handleGenerateProof = async () => {
    if (!scanResult || scanResult.mode !== 'nfc') {
      Alert.alert('Error', 'Please scan and validate a document first');
      return;
    }

    try {
      // Configure what we want to prove (age ≥ 18 in this example)
      const proofRequest = {
        type: 'disclose' as const,
        payload: {
          minAge: 18,
          type: 'age_verification',
        },
      };

      // Generate the privacy-preserving proof
      const proof = await client.generateProof(proofRequest);
      Alert.alert('Success', 'Proof generated successfully!');
      console.log('Generated proof:', proof);
    } catch (error: any) {
      Alert.alert('Error', `Proof generation failed: ${error?.message || 'Unknown error'}`);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Self SDK Demo</Text>

      {/* 
        DEMO SECTION 1: DOCUMENT SCANNING
        =================================
        - Start here: First scan MRZ, then NFC
        - Notice how NFC button is disabled until MRZ is complete
        - This shows the sequential dependency
      */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Document Scanning</Text>

        <TouchableOpacity
          style={[styles.button, isScanning && styles.buttonDisabled]}
          onPress={handleMRZScan}
          disabled={isScanning}
        >
          <Text style={styles.buttonText}>
            {isScanning ? 'Scanning...' : '1. Scan MRZ'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button,
            (!mrzInfo || isScanning) && styles.buttonDisabled,
          ]}
          onPress={handleNFCScan}
          disabled={!mrzInfo || isScanning}
        >
          <Text style={styles.buttonText}>
            {isScanning ? 'Scanning...' : '2. Scan NFC'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* 
        DEMO SECTION 2: DOCUMENT PROCESSING
        ===================================
        - These buttons become available after NFC scan
        - Shows how validation and proof generation work
        - Both require the complete NFC scan data
      */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Document Processing</Text>

        <TouchableOpacity
          style={[
            styles.button,
            (!scanResult || scanResult.mode !== 'nfc') && styles.buttonDisabled,
          ]}
          onPress={handleValidateDocument}
          disabled={!scanResult || scanResult.mode !== 'nfc'}
        >
          <Text style={styles.buttonText}>3. Validate Document</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button,
            (!scanResult || scanResult.mode !== 'nfc') && styles.buttonDisabled,
          ]}
          onPress={handleGenerateProof}
          disabled={!scanResult || scanResult.mode !== 'nfc'}
        >
          <Text style={styles.buttonText}>4. Generate Proof</Text>
        </TouchableOpacity>
      </View>

      {/* 
        DEMO DATA DISPLAY: MRZ RESULTS
        ==============================
        - This section appears after successful MRZ scan
        - Shows the basic document data extracted from MRZ
        - Point out this is just the basic info needed for NFC unlock
      */}
      {mrzInfo && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📄 MRZ Information Extracted</Text>
          <Text style={styles.infoText}>
            Document Number: {mrzInfo.documentNumber}
          </Text>
          <Text style={styles.infoText}>
            Date of Birth: {mrzInfo.dateOfBirth}
          </Text>
          <Text style={styles.infoText}>
            Date of Expiry: {mrzInfo.dateOfExpiry}
          </Text>
          <Text style={styles.infoText}>
            Issuing Country: {mrzInfo.issuingCountry}
          </Text>
          <Text style={styles.infoText}>
            Document Type: {mrzInfo.documentType}
          </Text>
        </View>
      )}

      {/* 
        DEMO DATA DISPLAY: NFC RESULTS
        ==============================
        - This section appears after successful NFC scan
        - Shows what data groups were successfully read from chip
        - Indicates much richer data is now available for validation/proofs
      */}
      {scanResult && scanResult.mode === 'nfc' && scanResult.passportData && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📡 NFC Data Successfully Read</Text>
          <Text style={styles.infoText}>
            Document Type: {scanResult.passportData.documentType}
          </Text>
          <Text style={styles.infoText}>
            Data Groups Available: {scanResult.passportData.dgPresents?.join(', ')}
          </Text>
          <Text style={styles.infoText}>
            ✅ Ready for validation and proof generation
          </Text>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  section: {
    marginBottom: 30,
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  infoText: {
    fontSize: 14,
    marginBottom: 8,
    color: '#666',
  },
});
