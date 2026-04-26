import CodeBlock from '../components/ui/CodeBlock'
import BearCard from '../components/ui/BearCard'

function VmIntro() {
  return (
    <div className="space-y-5">
      <h2 className="text-xl font-extrabold text-vm-orange">🖥️ ¿Qué son las VMs?</h2>
      <p className="text-sm text-bear-text-light">Una VM es una <span className="text-vm-orange font-bold">computadora completa simulada</span> dentro de tu computadora. Tiene su propio sistema operativo, CPU virtual, RAM y disco.</p>
      <div className="grid lg:grid-cols-2 gap-4">
        <BearCard title="¿Para qué sirven?" icon="🤔" variant="peach">
          <ul className="space-y-1.5 text-xs">
            <li>✅ <strong>Probar otros OS</strong> — Linux en Windows, Windows en Mac</li>
            <li>✅ <strong>Entornos aislados</strong> — desarrollo, testing</li>
            <li>✅ <strong>Servidores</strong> — múltiples servidores en 1 máquina</li>
            <li>✅ <strong>Seguridad</strong> — malware testing en sandbox</li>
            <li>✅ <strong>Cloud</strong> — AWS/Azure/GCP son VMs</li>
          </ul>
        </BearCard>
        <BearCard title="Conceptos" icon="📖" variant="purple">
          <ul className="space-y-1 text-xs">
            <li><span className="text-vm-orange font-bold">Hypervisor</span> — Software que crea VMs</li>
            <li><span className="text-vm-orange font-bold">Host</span> — Tu máquina real</li>
            <li><span className="text-vm-orange font-bold">Guest</span> — La VM (sistema invitado)</li>
            <li><span className="text-vm-orange font-bold">Snapshot</span> — Foto del estado de la VM</li>
            <li><span className="text-vm-orange font-bold">ISO</span> — Imagen de instalación del OS</li>
          </ul>
        </BearCard>
      </div>
    </div>
  )
}

function VmTypes() {
  return (
    <div className="space-y-5">
      <h2 className="text-xl font-extrabold text-vm-orange">📋 Tipos de Virtualización</h2>
      <div className="grid lg:grid-cols-2 gap-4">
        <BearCard title="Tipo 1 (Bare-metal)" icon="🏗️" variant="peach">
          <ul className="space-y-1 text-xs">
            <li>Se instala DIRECTO en el hardware (sin OS host)</li>
            <li>Más rendimiento y seguro</li>
            <li>Usado en servidores y cloud</li>
            <li>Ejemplos: VMware ESXi, Hyper-V, KVM, Xen</li>
          </ul>
        </BearCard>
        <BearCard title="Tipo 2 (Hosted)" icon="💻" variant="blue">
          <ul className="space-y-1 text-xs">
            <li>Se instala SOBRE tu sistema operativo</li>
            <li>Más fácil de usar, menos rendimiento</li>
            <li>Usado para desarrollo y testing</li>
            <li>Ejemplos: VirtualBox, VMware Workstation, Parallels</li>
          </ul>
        </BearCard>
      </div>
    </div>
  )
}

function VmVbox() {
  return (
    <div className="space-y-5">
      <h2 className="text-xl font-extrabold text-vm-orange">📦 VirtualBox</h2>
      <p className="text-sm text-bear-text-light">El virtualizador gratuito más popular. Open source.</p>
      <div className="grid lg:grid-cols-2 gap-4">
        <BearCard title="Crear una VM" icon="🚀" variant="peach">
          <ol className="space-y-1.5 text-xs list-decimal pl-4">
            <li>Descargar VirtualBox de virtualbox.org</li>
            <li>Descargar ISO de Ubuntu (ubuntu.com)</li>
            <li>New → nombre, tipo Linux, Ubuntu 64-bit</li>
            <li>RAM: 2-4 GB</li>
            <li>Disco: crear VDI, 20-40 GB dinámico</li>
            <li>Settings → Storage → montar ISO</li>
            <li>Start → instalar Ubuntu normalmente</li>
            <li>Instalar Guest Additions (mejor rendimiento)</li>
          </ol>
        </BearCard>
        <CodeBlock title="Configuración recomendada" language="bash" code={`# Para desarrollo
RAM:     4 GB (mínimo 2)
CPU:     2 cores
Disco:   40 GB dinámico
Red:     NAT (acceso a internet)
         o Bridge (IP propia en la red)
Shared:  Carpeta compartida con el host

# Guest Additions (dentro de la VM)
sudo apt update
sudo apt install virtualbox-guest-additions-iso
sudo mount /dev/cdrom /mnt
cd /mnt && sudo ./VBoxLinuxAdditions.run
# Reiniciar`} />
      </div>
    </div>
  )
}

function VmWsl() {
  return (
    <div className="space-y-5">
      <h2 className="text-xl font-extrabold text-vm-orange">🪟 WSL2 (Windows Subsystem for Linux)</h2>
      <p className="text-sm text-bear-text-light">Linux REAL dentro de Windows. Sin VM completa. Rápido e integrado.</p>
      <div className="grid lg:grid-cols-2 gap-4">
        <CodeBlock title="Instalar WSL2" language="bash" code={`# En PowerShell como Admin:
wsl --install

# Instalar distribución específica
wsl --install -d Ubuntu-22.04

# Listar distribuciones disponibles
wsl --list --online

# Listar instaladas
wsl --list --verbose

# Establecer WSL2 como default
wsl --set-default-version 2

# Acceder a Linux
wsl

# Acceder a archivos Windows desde Linux
cd /mnt/c/Users/TuUsuario/Desktop

# Acceder a archivos Linux desde Windows
# En Explorer: \\wsl$\Ubuntu\home\tuusuario`} />
        <div className="space-y-4">
          <BearCard title="¿Por qué WSL2?" icon="⭐" variant="mint">
            <ul className="space-y-1 text-xs">
              <li>✅ Linux real (kernel completo)</li>
              <li>✅ Mucho más rápido que VM</li>
              <li>✅ Integrado con Windows y VSCode</li>
              <li>✅ Docker Desktop usa WSL2</li>
              <li>✅ Acceso a archivos bidireccional</li>
              <li>✅ Comandos Linux nativos (grep, ssh, etc)</li>
            </ul>
          </BearCard>
          <BearCard title="WSL2 + VSCode" icon="💎" variant="blue">
            <p className="text-xs">Instala extensión <strong>"WSL"</strong> en VSCode. Luego desde WSL escribe <code className="font-code">code .</code> y VSCode abre conectado a Linux.</p>
          </BearCard>
        </div>
      </div>
    </div>
  )
}

function VmVsDocker() {
  return (
    <div className="space-y-5">
      <h2 className="text-xl font-extrabold text-vm-orange">⚔️ VMs vs Docker</h2>
      <div className="grid lg:grid-cols-2 gap-4">
        <BearCard title="🖥️ Máquina Virtual" icon="🖥️" variant="peach">
          <ul className="space-y-1.5 text-xs">
            <li><strong>OS completo</strong> — Cada VM tiene su propio kernel</li>
            <li><strong>Pesada</strong> — GBs de espacio, minutos para arrancar</li>
            <li><strong>Aislamiento total</strong> — Separación completa</li>
            <li><strong>Más segura</strong> — Para workloads sensibles</li>
            <li>📌 <strong>Usar para:</strong> probar otros OS, servidores de producción, workloads que necesitan aislamiento total</li>
          </ul>
        </BearCard>
        <BearCard title="🐳 Docker (Contenedor)" icon="🐳" variant="blue">
          <ul className="space-y-1.5 text-xs">
            <li><strong>Comparte kernel</strong> — Usa el kernel del host</li>
            <li><strong>Ligero</strong> — MBs de espacio, segundos para arrancar</li>
            <li><strong>Aislamiento de proceso</strong> — Separación a nivel de app</li>
            <li><strong>Más eficiente</strong> — Más contenedores por máquina</li>
            <li>📌 <strong>Usar para:</strong> microservicios, desarrollo, CI/CD, apps web</li>
          </ul>
        </BearCard>
      </div>
      <BearCard title="¿Cuál usar?" icon="🤔" variant="green">
        <ul className="space-y-1 text-xs">
          <li>🐳 <strong>Docker</strong> — 90% de los casos en desarrollo web</li>
          <li>🖥️ <strong>VM</strong> — Cuando necesitas otro OS completo o aislamiento total</li>
          <li>🪟 <strong>WSL2</strong> — Linux en Windows para desarrollo diario</li>
          <li>☁️ <strong>Cloud VMs</strong> — Servidores de producción (luego Docker encima)</li>
        </ul>
      </BearCard>
    </div>
  )
}

function VmCloud() {
  return (
    <div className="space-y-5">
      <h2 className="text-xl font-extrabold text-vm-orange">☁️ VMs en la Nube</h2>
      <p className="text-sm text-bear-text-light">AWS, Azure, GCP — todos venden VMs en la nube.</p>
      <div className="grid lg:grid-cols-2 gap-4">
        <BearCard title="Proveedores principales" icon="☁️" variant="blue">
          <ul className="space-y-2 text-xs">
            <li><span className="text-bear-yellow-dark font-bold">AWS EC2</span> — El más popular. Free tier 1 año. t2.micro gratis.</li>
            <li><span className="text-bear-blue-dark font-bold">Azure VMs</span> — Microsoft. Integración con Windows/AD.</li>
            <li><span className="text-bear-red-dark font-bold">Google Compute</span> — Google Cloud. Bueno para ML.</li>
            <li><span className="text-bear-green-dark font-bold">DigitalOcean</span> — Simple. Droplets desde $4/mes.</li>
            <li><span className="text-bear-purple-dark font-bold">Linode/Vultr</span> — Barato y simple.</li>
          </ul>
        </BearCard>
        <div className="space-y-4">
          <CodeBlock title="Conectar por SSH" language="bash" code={`# Crear llave SSH
ssh-keygen -t ed25519

# Conectar a VM en la nube
ssh -i mi-llave.pem ubuntu@12.34.56.78

# Copiar archivos a la VM
scp mi-app.tar.gz ubuntu@12.34.56.78:/home/ubuntu/

# En la VM: instalar Docker
curl -fsSL https://get.docker.com | sh
docker compose up -d`} />
          <BearCard title="🌈 ¡Completado!" icon="🎉" variant="pink">
            <ul className="space-y-1 text-xs">
              <li><span className="text-bear-green-dark">✓</span> Docker — contenedores</li>
              <li><span className="text-bear-green-dark">✓</span> VMs — virtualización completa</li>
              <li><span className="text-bear-green-dark">✓</span> WSL2 — Linux en Windows</li>
              <li><span className="text-bear-green-dark">✓</span> Cloud — VMs en producción</li>
            </ul>
          </BearCard>
        </div>
      </div>
    </div>
  )
}

export const vmTopics = {
  'vm-intro': VmIntro, 'vm-types': VmTypes, 'vm-vbox': VmVbox,
  'vm-wsl': VmWsl, 'vm-vs-docker': VmVsDocker, 'vm-cloud': VmCloud,
}
