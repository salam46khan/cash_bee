import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldSeparator,
} from "@/components/ui/field"
import RegistationImg from "@/assets/images/register.jpg"
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form"
import { useForm } from "react-hook-form"
import { Input } from "@/components/ui/input"
import z from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Link, useNavigate } from "react-router"
import GoogleLogin from "./google-login"
import Password from "@/components/ui/password"
import { useRegisterMutation } from "@/Redux/Feature/auth.api"
import { toast } from "sonner"

const RegistationSchema = z.object({
  name: z.string(),
  email: z.email(),
  password: z.string()
})

export function RegistationForm({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {

  const [register] = useRegisterMutation()
  const navigate = useNavigate()

  const form = useForm<z.infer<typeof RegistationSchema>>({
    resolver: zodResolver(RegistationSchema),
    defaultValues: {
      name: "",
      email: "",
      password: ""
    }
  })
  const handleRegistation = async(data: z.infer<typeof RegistationSchema>) =>{
    const userInfo = {
      name: data.name,
      email : data.email,
      password: data.password
    }
    try {
      const result = await register(userInfo).unwrap()
      if(result.success){
        navigate('/login')
        toast.success('registation success')
      }
    } catch (error) {
      console.log(error);
    }
  }
  
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          <div className="bg-muted relative hidden md:block">
            <img
              src={RegistationImg}
              alt="Image"
              className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
            />
          </div>

          <div className="p-6 md:p-8">
            <FieldGroup>
              <div className="flex flex-col items-center gap-2 text-center">
                <h1 className="text-2xl font-bold">Welcome to KashBee</h1>
                <p className="text-muted-foreground text-balance">
                  Create your account
                </p>
              </div>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(handleRegistation)} className="space-y-5">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input placeholder="name" {...field} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input placeholder="email" {...field} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                          <Password {...field}/>
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <Button className="w-full" type="submit">Submit</Button>
                </form>
              </Form>
              
              <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
                Or continue with
              </FieldSeparator>
              <Field className="">
                
                <GoogleLogin />
                
              </Field>
              <FieldDescription className="text-center">
                Have you already an account? <Link to={'/login'}>Login</Link>
              </FieldDescription>
            </FieldGroup>
          </div>
          
        </CardContent>
      </Card>
      
    </div>
  )
}
