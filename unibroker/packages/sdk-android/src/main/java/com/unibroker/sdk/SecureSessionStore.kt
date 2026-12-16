package com.unibroker.sdk

import android.content.Context
import android.security.keystore.KeyGenParameterSpec
import android.security.keystore.KeyProperties
import androidx.security.crypto.EncryptedSharedPreferences
import androidx.security.crypto.MasterKey
import java.io.IOException
import java.security.GeneralSecurityException

class SecureSessionStore(context: Context) {
    private val masterKey = MasterKey.Builder(context)
        .setKeyScheme(MasterKey.KeyScheme.AES256_GCM)
        .build()

    private val sharedPreferences = EncryptedSharedPreferences.create(
        context,
        "unibroker_secure_prefs",
        masterKey,
        EncryptedSharedPreferences.PrefKeyEncryptionScheme.AES256_SIV,
        EncryptedSharedPreferences.PrefValueEncryptionScheme.AES256_GCM
    )

    fun saveSession(brokerId: String, accountId: String, sessionJson: String) {
        sharedPreferences.edit().putString("${brokerId}_${accountId}", sessionJson).apply()
    }

    fun getSession(brokerId: String, accountId: String): String? {
        return sharedPreferences.getString("${brokerId}_${accountId}", null)
    }

    fun deleteSession(brokerId: String, accountId: String) {
        sharedPreferences.edit().remove("${brokerId}_${accountId}").apply()
    }
}
