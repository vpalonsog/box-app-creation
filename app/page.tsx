"use client"

import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { motion, AnimatePresence } from "framer-motion"
import { Loader2, Mail, Lock, User, ArrowRight, Github } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { AnimatedBox } from "@/components/animated-box"
import { ModeToggle } from "@/components/mode-toggle"
import { register } from "@/actions/register"
import { toast } from "sonner"
import { useLanguage } from "@/context/language-context"
import { LanguageDialog } from "@/components/language-dialog"
import { translations } from "@/lib/translations"


export default function LoginPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState("login")
  const { t } = useLanguage()
  const [showLanguageDialog, setShowLanguageDialog] = useState(false)
  const [pendingRoute, setPendingRoute] = useState<string | null>(null)

  const LoginSchema = z.object({
    email: z.string().email(t("validation.invalidEmail")),
    password: z.string().min(1, t("validation.passwordRequired")),
  })

  const RegisterSchema = z.object({
    email: z.string().email(t("validation.invalidEmail")),
    password: z.string().min(6, t("validation.passwordMin")),
    name: z.string().min(1, t("validation.nameRequired")),
  })

  const loginForm = useForm<z.infer<typeof LoginSchema>>({
    resolver: zodResolver(LoginSchema),
    defaultValues: { email: "", password: "" },
  })

  const registerForm = useForm<z.infer<typeof RegisterSchema>>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: { email: "", password: "", name: "" },
  })

  const onLogin = async (values: z.infer<typeof LoginSchema>) => {
    setIsLoading(true)
    try {
      const result = await signIn("credentials", {
        email: values.email,
        password: values.password,
        redirect: false,
      })

      if (result?.error) {
        toast.error(t("toast.invalidCredentials"))
      } else {
        setPendingRoute("/home")
        setShowLanguageDialog(true)
      }
    } catch (error) {
      toast.error(t("toast.somethingWentWrong"))
    } finally {
      setIsLoading(false)
    }
  }

  const onRegister = async (values: z.infer<typeof RegisterSchema>) => {
    setIsLoading(true)
    try {
      const result = await register(values)
      if (result.error) {
        toast.error(result.error)
      } else {
        toast.success(t("toast.accountCreated"))
        setActiveTab("login")
        registerForm.reset()
      }
    } catch (error) {
      toast.error(t("toast.somethingWentWrong"))
    } finally {
      setIsLoading(false)
    }
  }

  const handleLanguageClose = (selectedLang?: "en" | "es") => {
    setShowLanguageDialog(false)
    if (pendingRoute) {
      const lang = selectedLang || "en"
      toast.success(translations[lang]["toast.loginSuccess"])
      router.push(pendingRoute)
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 relative">
      {/* Theme Toggle in top right */}
      <div className="absolute top-4 right-4 z-50">
        <ModeToggle />
      </div>

      <LanguageDialog isOpen={showLanguageDialog} onClose={handleLanguageClose} />

      <div className="w-full max-w-md flex flex-col items-center gap-6">
        {/* Animated Box */}
        <div className="mb-4">
          <AnimatedBox />
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="login">{t("login.signIn")}</TabsTrigger>
            <TabsTrigger value="register">{t("login.register")}</TabsTrigger>
          </TabsList>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <TabsContent value="login" className="mt-0">
                <Card className="border-border shadow-lg bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle>{t("login.title")}</CardTitle>
                    <CardDescription>{t("login.description")}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <form onSubmit={loginForm.handleSubmit(onLogin)} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">{t("login.email")}</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input id="email" className="pl-9" placeholder="hello@example.com" {...loginForm.register("email")} />
                        </div>
                        {loginForm.formState.errors.email && (
                          <p className="text-sm text-destructive">{loginForm.formState.errors.email.message}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="password">{t("login.password")}</Label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input id="password" type="password" className="pl-9" placeholder="••••••" {...loginForm.register("password")} />
                        </div>
                        {loginForm.formState.errors.password && (
                          <p className="text-sm text-destructive">{loginForm.formState.errors.password.message}</p>
                        )}
                      </div>
                      <Button className="w-full" type="submit" disabled={isLoading}>
                        {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : t("login.signIn")}
                      </Button>
                    </form>


                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="register" className="mt-0">
                <Card className="border-border shadow-lg bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle>{t("register.title")}</CardTitle>
                    <CardDescription>{t("register.description")}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <form onSubmit={registerForm.handleSubmit(onRegister)} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">{t("register.name")}</Label>
                        <div className="relative">
                          <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input id="name" className="pl-9" placeholder="John Doe" {...registerForm.register("name")} />
                        </div>
                        {registerForm.formState.errors.name && (
                          <p className="text-sm text-destructive">{registerForm.formState.errors.name.message}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="register-email">{t("register.email")}</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input id="register-email" className="pl-9" placeholder="hello@example.com" {...registerForm.register("email")} />
                        </div>
                        {registerForm.formState.errors.email && (
                          <p className="text-sm text-destructive">{registerForm.formState.errors.email.message}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="register-password">{t("register.password")}</Label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input id="register-password" type="password" className="pl-9" placeholder="••••••" {...registerForm.register("password")} />
                        </div>
                        {registerForm.formState.errors.password && (
                          <p className="text-sm text-destructive">{registerForm.formState.errors.password.message}</p>
                        )}
                      </div>
                      <Button className="w-full" type="submit" disabled={isLoading}>
                        {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : t("register.create")}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>
            </motion.div>
          </AnimatePresence>
        </Tabs>

        <button
          onClick={() => {
            setPendingRoute("/home")
            setShowLanguageDialog(true)
          }}
          className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
        >
          {t("login.guest")} <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </main>
  )
}
