package com.soyab.ai.agents

import android.util.Log

class TechnicalAgent {
    companion object {
        private const val TAG = "TechnicalAgent"
    }

    fun executeTask(task: String) {
        Log.d(TAG, "Executing technical task: $task")
    }
}