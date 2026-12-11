package com.bandito.app

import android.app.Application
import android.content.Context
import com.bandito.app.data.GuardStore

/** Point d'entrée : un seul [GuardStore] partagé par l'interface et le service gardien. */
class BanditoApp : Application() {
    lateinit var store: GuardStore
        private set

    override fun onCreate() {
        super.onCreate()
        store = GuardStore(this)
    }

    companion object {
        fun store(context: Context): GuardStore = (context.applicationContext as BanditoApp).store
    }
}
