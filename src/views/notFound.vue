<script setup lang="ts">
import { useRouter } from "vue-router";
import { Button } from "@/components/ui/button";
import { AlertCircle, Home } from "lucide-vue-next";

const router = useRouter();

// Helper functions for navigation
const goToDashboard = () => router.push("/");
const goBack = () => router.back();

const currentYear = new Date().getFullYear();
</script>

<template>
  <main class="min-h-screen flex flex-col items-center justify-center p-6 text-center">
    <div class="space-y-6">
      <div class="flex justify-center">
        <AlertCircle :size="80" class="text-zinc-300 animate-bounce" />
      </div>
      
      <div class="space-y-2">
        <h1 class="text-4xl font-extrabold tracking-tight lg:text-5xl text-zinc-900">
          404 - Page Not Found
        </h1>
        <p class="text-zinc-500 max-w-[500px] mx-auto">
          The todo you are looking for might have been deleted, or the URL address is incorrect. 
          Let's get you back to your dashboard.
        </p>
      </div>

      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <Button 
          @click="goToDashboard" 
          class="flex items-center gap-2 px-8"
        >
          <Home :size="18" />
          Go to Dashboard
        </Button>
        
        <Button 
          variant="outline" 
          @click="goBack"
        >
          Go Back
        </Button>
      </div>
    </div>

    <footer class="absolute bottom-8 text-zinc-400 text-sm">
      ToDo App Project &copy; {{ currentYear }}
    </footer>
  </main>
</template>